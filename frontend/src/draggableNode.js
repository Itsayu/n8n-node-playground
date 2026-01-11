export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData("application/reactflow", JSON.stringify(appData));
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="group flex flex-col items-center justify-center gap-2 p-2 
                 min-w-[70px] sm:min-w-[90px] h-16 sm:h-20 rounded-xl border-2 
                 border-[var(--node-border)] bg-[var(--node-bg)] cursor-grab 
                 active:cursor-grabbing hover:border-[var(--node-accent)] 
                 hover:shadow-lg transition-all duration-200"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      <span className="text-xl sm:text-2xl text-slate-400 group-hover:text-[var(--node-accent)] transition-colors">
        {icon}
      </span>
      <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-tight text-slate-500">
        {label}
      </span>
    </div>
  );
};