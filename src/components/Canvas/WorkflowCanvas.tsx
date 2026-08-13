import { useCallback, useRef, useEffect } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  Background,
  BackgroundVariant,
  ReactFlowProvider,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  useReactFlow,
} from '@xyflow/react';
import type {
  Connection,
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import { useWorkflowStore } from '../../store/workflowStore';
import type { NodeType, NodeData } from '../../store/types';
import { nodeTypes } from '../Nodes';
import Sidebar from './Sidebar';
import NodeFormPanel from '../Forms/NodeFormPanel';
import CanvasControls from './Controls';
import TitleBlock from './TitleBlock';

function WorkflowCanvasInner() {
  const {
    nodes: storeNodes,
    edges: storeEdges,
    setNodes,
    setEdges,
    addNode,
    deleteNode,
    setSelectedNode,
    selectedNodeId,
    validateWorkflow,
    simulateWorkflow,
    clearSimulation,
    validationErrors,
  } = useWorkflowStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  // Synchronize local state with store
  const [nodes, setNodesState] = useNodesState(storeNodes);
  const [edges, setEdgesState] = useEdgesState(storeEdges);

  useEffect(() => {
    setNodesState(storeNodes);
  }, [storeNodes, setNodesState]);

  useEffect(() => {
    setEdgesState(storeEdges);
  }, [storeEdges, setEdgesState]);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      const updatedNodes = applyNodeChanges(changes, nodes) as Node<NodeData>[];
      setNodesState(updatedNodes);
      setNodes(updatedNodes);
    },
    [nodes, setNodesState, setNodes]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      const updatedEdges = applyEdgeChanges(changes, edges);
      setEdgesState(updatedEdges);
      setEdges(updatedEdges);
    },
    [edges, setEdgesState, setEdges]
  );

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge: Edge = {
        ...params,
        id: `edge-${uuidv4()}`,
        type: 'default',
        animated: true,
      };
      const updatedEdges = addEdge(newEdge, edges);
      setEdgesState(updatedEdges);
      setEdges(updatedEdges);
    },
    [edges, setEdgesState, setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type) return;

      if (!reactFlowWrapper.current) return;

      // Convert screen coordinates to canvas coordinates. Subtracting the
      // wrapper offset by hand ignored pan and zoom, so a node dropped on a
      // panned or zoomed sheet landed somewhere else entirely.
      const dropped = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      const position = { x: dropped.x - 110, y: dropped.y - 40 };

      const newNode: Node<NodeData> = {
        id: `node-${uuidv4()}`,
        type,
        position,
        data: {
          label: type.charAt(0).toUpperCase() + type.slice(1),
          nodeType: type,
          ...(type === 'start' && { title: 'Start Workflow' }),
          ...(type === 'task' && {
            title: 'New Task',
            description: 'Define the task parameters',
          }),
          ...(type === 'approval' && {
            title: 'Approval Request',
            approverRole: 'Manager',
          }),
          ...(type === 'automated' && {
            title: 'Automated Step',
            actionId: 'SYNC_DATA',
          }),
          ...(type === 'end' && {
            endMessage: 'Workflow Completed',
          }),
        } as any,
      };

      addNode(newNode);
    },
    [addNode, screenToFlowPosition]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  useEffect(() => {
    if (nodes.length > 0 || edges.length > 0) {
      validateWorkflow();
    }
  }, [nodes, edges, validateWorkflow]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedNodeId) {
        if (
          event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLTextAreaElement ||
          event.target instanceof HTMLSelectElement
        ) {
          return;
        }
        deleteNode(selectedNodeId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeId, deleteNode]);

  const isValid = validationErrors.length === 0 && storeNodes.length > 0;

  return (
    <div className="flex h-full w-full overflow-hidden">
      <Sidebar
        onDragStart={(event, nodeType) => {
          event.dataTransfer.setData('application/reactflow', nodeType);
          event.dataTransfer.effectAllowed = 'move';
        }}
      />
      
      <div className="flex-1 relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          deleteKeyCode={[]}
          proOptions={{ hideAttribution: true }}
        >
          {/* Ruled sheet, not a dot grid: a drawing is measured. */}
          <Background variant={BackgroundVariant.Lines} color="#d6dad2" gap={28} size={1} />

          <CanvasControls
            onReset={() => {
              if (confirm('Clear the entire workflow canvas? This cannot be undone.')) {
                setNodes([]);
                setEdges([]);
                setSelectedNode(null);
                clearSimulation();
              }
            }}
            onTest={simulateWorkflow}
            isValid={isValid}
          />
        </ReactFlow>

        <TitleBlock />
      </div>

      <div className="inspector">
        <NodeFormPanel />
      </div>
    </div>
  );
}

export default function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner />
    </ReactFlowProvider>
  );
}

