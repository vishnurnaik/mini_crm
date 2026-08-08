import { motion } from "framer-motion";
import {
  Eye,
  Pencil,
  Phone
} from "lucide-react";

import { Customer } from "../../types";
import Badge from "../common/Badge";

interface Props {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onView: (customer: Customer) => void;
}

export default function CustomerTable({
  customers,
  onEdit,
  onView
}: Props) {
  if (!customers.length) {
    return (
      <div className="table-empty">
        <div className="empty-icon">
          👥
        </div>

        <h3>No customers found</h3>

        <p>
          Add your first customer to get
          started.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Business</th>
            <th>Type</th>
            <th>Mobile</th>
            <th>Status</th>
            <th>Follow-up</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {customers.map(
            (customer, index) => (
              <motion.tr
                key={customer.id}
                initial={{
                  opacity: 0,
                  y: 8
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: index * 0.03
                }}
              >
                <td>
                  <div className="customer-cell">
                    <div className="avatar">
                      {customer.name
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <strong>
                        {customer.name}
                      </strong>

                      <span>
                        {customer.email ||
                          "No email"}
                      </span>
                    </div>
                  </div>
                </td>

                <td>
                  {customer.businessName}
                </td>

                <td>
                  <Badge
                    value={customer.type}
                  />
                </td>

                <td>
                  <span className="phone">
                    <Phone size={14} />
                    {customer.mobile}
                  </span>
                </td>

                <td>
                  <Badge
                    value={customer.status}
                  />
                </td>

                <td>
                  {customer.followUpDate
                    ? new Date(
                        customer.followUpDate
                      ).toLocaleDateString(
                        "en-IN"
                      )
                    : "—"}
                </td>

                <td>
                  <div className="table-actions">
                    <button
                      onClick={() =>
                        onView(customer)
                      }
                      title="View"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() =>
                        onEdit(customer)
                      }
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}