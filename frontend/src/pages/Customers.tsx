import {
  useCallback,
  useEffect,
  useState
} from "react";

import {
  Plus,
  Search,
  RefreshCw
} from "lucide-react";

import { motion } from "framer-motion";

import {
  getCustomers
} from "../api/customer.api";

import {
  Customer
} from "../types";

import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import CustomerForm from "../components/customers/CustomerForm";
import CustomerTable from "../components/customers/CustomerTable";

export default function Customers() {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [open, setOpen] =
    useState(false);

  const [selected, setSelected] =
    useState<Customer | null>(null);

  const loadCustomers = useCallback(
    async () => {
      try {
        setLoading(true);

        const result =
          await getCustomers(search);

        setCustomers(result.data);
      } finally {
        setLoading(false);
      }
    },
    [search]
  );

  useEffect(() => {
    const timer = setTimeout(
      loadCustomers,
      300
    );

    return () =>
      clearTimeout(timer);
  }, [loadCustomers]);

  function openCreate() {
    setSelected(null);
    setOpen(true);
  }

  function openEdit(customer: Customer) {
    setSelected(customer);
    setOpen(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="page-header-row">
        <div>
          <p className="eyebrow">
            CRM
          </p>

          <h1>Customers</h1>

          <p>
            Manage customers, leads and
            follow-ups.
          </p>
        </div>

        <Button onClick={openCreate}>
          <Plus size={17} />
          Add Customer
        </Button>
      </div>

      <div className="content-panel">
        <div className="toolbar">
          <div className="search-box">
            <Search size={17} />

            <input
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search customers..."
            />
          </div>

          <button
            className="icon-button"
            onClick={loadCustomers}
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <div className="loading">
            Loading customers...
          </div>
        ) : (
          <CustomerTable
            customers={customers}
            onEdit={openEdit}
            onView={(customer) =>
              console.log(
                "View customer",
                customer
              )
            }
          />
        )}
      </div>

      <Modal
        open={open}
        onClose={() =>
          setOpen(false)
        }
      >
        <CustomerForm
          customer={selected}
          onCancel={() =>
            setOpen(false)
          }
          onSuccess={() => {
            setOpen(false);
            loadCustomers();
          }}
        />
      </Modal>
    </motion.div>
  );
}