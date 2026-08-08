import { motion } from "framer-motion";
import { Pencil, AlertTriangle } from "lucide-react";

import { Product } from "../../types";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
}

export default function ProductTable({
  products,
  onEdit
}: Props) {
  if (!products.length) {
    return (
      <div className="table-empty">
        <div className="empty-icon">
          📦
        </div>

        <h3>No products found</h3>

        <p>
          Add your first product to start
          managing inventory.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Warehouse</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {products.map(
            (product, index) => {
              const lowStock =
                product.currentStock <=
                product.minStock;

              return (
                <motion.tr
                  key={product.id}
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
                      index * 0.03
                  }}
                >
                  <td>
                    <div className="product-name">
                      <div className="product-icon">
                        📦
                      </div>

                      <strong>
                        {product.name}
                      </strong>
                    </div>
                  </td>

                  <td>
                    <code>
                      {product.sku}
                    </code>
                  </td>

                  <td>
                    {product.category}
                  </td>

                  <td>
                    ₹
                    {Number(
                      product.unitPrice
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </td>

                  <td>
                    <div className="stock-value">
                      {lowStock && (
                        <AlertTriangle
                          size={14}
                        />
                      )}

                      <strong
                        className={
                          lowStock
                            ? "low-stock"
                            : ""
                        }
                      >
                        {
                          product.currentStock
                        }
                      </strong>

                      <span>
                        / min{" "}
                        {
                          product.minStock
                        }
                      </span>
                    </div>
                  </td>

                  <td>
                    {product.warehouse}
                  </td>

                  <td>
                    <button
                      className="small-action"
                      onClick={() =>
                        onEdit(product)
                      }
                    >
                      <Pencil
                        size={15}
                      />
                    </button>
                  </td>
                </motion.tr>
              );
            }
          )}
        </tbody>
      </table>
    </div>
  );
}