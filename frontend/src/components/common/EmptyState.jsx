
import { motion } from "framer-motion";
import { ScrollText } from "lucide-react";

export default function EmptyState({
  icon: Icon = ScrollText,
  title = "Nothing here yet",
  description = "Your scrolls will appear here when they are ready.",
  action,
  actionLabel = "Explore",
  onAction,
  className = "",
}) {
  const DisplayIcon = Icon;

  return (
    <motion.section
      className={`empty-state ${className}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="empty-state-icon">
        <DisplayIcon size={34} strokeWidth={1.5} />
      </div>

      <h2>{title}</h2>
      <p>{description}</p>

      {action && (
        <div className="empty-state-action">
          {action}
        </div>
      )}

      {!action && onAction && (
        <button
          type="button"
          className="portal-primary-button"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </motion.section>
  );
}
