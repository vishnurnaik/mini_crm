import {
  Users,
  Package,
  FileText,
  AlertTriangle
} from "lucide-react";

import { motion } from "framer-motion";

const stats = [
  {
    title: "Total Customers",
    value: "248",
    icon: Users
  },
  {
    title: "Products",
    value: "1,284",
    icon: Package
  },
  {
    title: "Today's Challans",
    value: "32",
    icon: FileText
  },
  {
    title: "Low Stock",
    value: "17",
    icon: AlertTriangle
  }
];

export default function Dashboard() {
  return (
    <div>
      <header className="page-header">
        <div>
          <p className="eyebrow">
            OVERVIEW
          </p>

          <h1>
            Good morning 👋
          </h1>

          <p>
            Here's what's happening with your
            operations today.
          </p>
        </div>
      </header>

      <section className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              className="stat-card"
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: index * 0.08
              }}
              whileHover={{
                y: -5
              }}
            >
              <div className="stat-icon">
                <Icon size={22} />
              </div>

              <span>
                {stat.title}
              </span>

              <strong>
                {stat.value}
              </strong>
            </motion.div>
          );
        })}
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <h2>
              Recent Challans
            </h2>

            <button>
              View all
            </button>
          </div>

          <div className="empty">
            No recent challans
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>
              Low Stock Alerts
            </h2>
          </div>

          <div className="empty">
            All stock levels look good
          </div>
        </div>
      </section>
    </div>
  );
}