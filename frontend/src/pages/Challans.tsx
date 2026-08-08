import {
  useCallback,
  useEffect,
  useState
} from "react";

import {
  Plus,
  Search,
  FileText,
  Eye
} from "lucide-react";

import { motion } from "framer-motion";

import {
  getChallans
} from "../api/challan.api";

import { Challan } from "../types";

import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";

import CreateChallanForm from "../components/challans/CreateChallanForm";

export default function Challans() {
  const [challans, setChallans] =
    useState<Challan[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [open, setOpen] =
    useState(false);

  const loadChallans =
    useCallback(async () => {
      try {
        setLoading(true);

        const result =
          await getChallans(
            search
          );

        setChallans(result.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, [search]);

  useEffect(() => {
    const timer = setTimeout(
      loadChallans,
      300
    );

    return () =>
      clearTimeout(timer);
  }, [loadChallans]);

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
    >
      <div className="page-header-row">
        <div>
          <p className="eyebrow">
            SALES
          </p>

          <h1>Sales Challans</h1>

          <p>
            Create and manage customer
            dispatch challans.
          </p>
        </div>

        <Button
          onClick={() =>
            setOpen(true)
          }
        >
          <Plus size={17} />
          New Challan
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
              placeholder="Search challan number..."
            />
          </div>
        </div>

        {loading ? (
          <div className="loading">
            Loading challans...
          </div>
        ) : challans.length === 0 ? (
          <div className="table-empty">
            <div className="empty-icon">
              📄
            </div>

            <h3>
              No challans found
            </h3>

            <p>
              Create your first sales
              challan.
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Challan</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total Qty</th>
                  <th>Status</th>
                  <th>Created By</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {challans.map(
                  (
                    challan,
                    index
                  ) => (
                    <motion.tr
                      key={
                        challan.id
                      }
                      initial={{
                        opacity: 0,
                        y: 8
                      }}
                      animate={{
                        opacity: 1,
                        y: 0
                      }}
                      transition={{
                        delay:
                          index * .03
                      }}
                    >
                      <td>
                        <div className="challan-number">
                          <div className="challan-icon">
                            <FileText
                              size={
                                16
                              }
                            />
                          </div>

                          <strong>
                            {
                              challan.challanNumber
                            }
                          </strong>
                        </div>
                      </td>

                      <td>
                        <div className="customer-mini">
                          <strong>
                            {
                              challan
                                .customer
                                .name
                            }
                          </strong>

                          <span>
                            {
                              challan
                                .customer
                                .businessName
                            }
                          </span>
                        </div>
                      </td>

                      <td>
                        {
                          challan.items
                            ?.length ??
                          0
                        }
                      </td>

                      <td>
                        {
                          challan.totalQuantity
                        }
                      </td>

                      <td>
                        <Badge
                          value={
                            challan.status
                          }
                        />
                      </td>

                      <td>
                        {
                          challan
                            .createdBy
                            .name
                        }
                      </td>

                      <td>
                        {new Date(
                          challan.createdAt
                        ).toLocaleDateString(
                          "en-IN"
                        )}
                      </td>

                      <td>
                        <button className="small-action">
                          <Eye
                            size={
                              15
                            }
                          />
                        </button>
                      </td>
                    </motion.tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={open}
        onClose={() =>
          setOpen(false)
        }
      >
        <CreateChallanForm
          onCancel={() =>
            setOpen(false)
          }
          onSuccess={() => {
            setOpen(false);
            loadChallans();
          }}
        />
      </Modal>
    </motion.div>
  );
}