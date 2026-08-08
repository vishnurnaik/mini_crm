import {
  useCallback,
  useEffect,
  useState
} from "react";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Package
} from "lucide-react";

import { motion } from "framer-motion";

import {
  getStockMovements
} from "../api/stock.api";

import { StockMovement } from "../types";

import Badge from "../components/common/Badge";

export default function StockMovements() {
  const [
    movements,
    setMovements
  ] = useState<StockMovement[]>([]);

  const [loading, setLoading] =
    useState(true);

  const loadMovements =
    useCallback(async () => {
      try {
        setLoading(true);

        const result =
          await getStockMovements();

        setMovements(result.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, []);

  useEffect(() => {
    loadMovements();
  }, [loadMovements]);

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
            INVENTORY
          </p>

          <h1>Stock Movements</h1>

          <p>
            Track every inventory IN and OUT
            movement.
          </p>
        </div>
      </div>

      <div className="content-panel">
        {loading ? (
          <div className="loading">
            Loading stock movements...
          </div>
        ) : movements.length === 0 ? (
          <div className="table-empty">
            <div className="empty-icon">
              📦
            </div>

            <h3>
              No stock movements
            </h3>

            <p>
              Stock activity will appear
              here.
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Movement</th>
                  <th>Quantity</th>
                  <th>Reason</th>
                  <th>Created By</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {movements.map(
                  (
                    movement,
                    index
                  ) => (
                    <motion.tr
                      key={
                        movement.id
                      }
                      initial={{
                        opacity: 0,
                        x: -10
                      }}
                      animate={{
                        opacity: 1,
                        x: 0
                      }}
                      transition={{
                        delay:
                          index * 0.03
                      }}
                    >
                      <td>
                        <div className="product-name">
                          <div className="product-icon">
                            <Package
                              size={
                                16
                              }
                            />
                          </div>

                          <strong>
                            {
                              movement
                                .product
                                .name
                            }
                          </strong>
                        </div>
                      </td>

                      <td>
                        <code>
                          {
                            movement
                              .product
                              .sku
                          }
                        </code>
                      </td>

                      <td>
                        <div
                          className={`movement-type ${movement.type.toLowerCase()}`}
                        >
                          {movement.type ===
                          "IN" ? (
                            <ArrowDownLeft
                              size={
                                15
                              }
                            />
                          ) : (
                            <ArrowUpRight
                              size={
                                15
                              }
                            />
                          )}

                          <Badge
                            value={
                              movement.type
                            }
                          />
                        </div>
                      </td>

                      <td>
                        <strong
                          className={
                            movement.type ===
                            "IN"
                              ? "stock-in"
                              : "stock-out"
                          }
                        >
                          {movement.type ===
                          "IN"
                            ? "+"
                            : "-"}
                          {
                            movement.quantity
                          }
                        </strong>
                      </td>

                      <td>
                        {
                          movement.reason
                        }
                      </td>

                      <td>
                        {
                          movement
                            .createdBy
                            .name
                        }
                      </td>

                      <td>
                        {new Date(
                          movement.createdAt
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </td>
                    </motion.tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}