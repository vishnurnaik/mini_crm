import {
  FormEvent,
  useState
} from "react";

import {
  createProduct,
  updateProduct
} from "../../api/product.api";

import { Product } from "../../types";
import Button from "../common/Button";

interface Props {
  product?: Product | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function ProductForm({
  product,
  onSuccess,
  onCancel
}: Props) {
  const [form, setForm] =
    useState({
      name: product?.name || "",
      sku: product?.sku || "",
      category:
        product?.category || "",
      unitPrice:
        product?.unitPrice?.toString() ||
        "",
      currentStock:
        product?.currentStock?.toString() ||
        "",
      minStock:
        product?.minStock?.toString() ||
        "",
      warehouse:
        product?.warehouse || ""
    });

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  function update(
    key: string,
    value: string
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value
    }));
  }

  async function submit(
    e: FormEvent
  ) {
    e.preventDefault();

    if (
      !form.name ||
      !form.sku ||
      !form.category ||
      !form.unitPrice ||
      !form.warehouse
    ) {
      setError(
        "Please fill all required fields"
      );
      return;
    }

    try {
      setLoading(true);

      const data = {
        name: form.name,
        sku: form.sku,
        category: form.category,
        unitPrice: Number(
          form.unitPrice
        ),
        currentStock: Number(
          form.currentStock || 0
        ),
        minStock: Number(
          form.minStock || 0
        ),
        warehouse: form.warehouse
      };

      if (product) {
        await updateProduct(
          product.id,
          data
        );
      } else {
        await createProduct(data);
      }

      onSuccess();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to save product"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="form-grid"
      onSubmit={submit}
    >
      <div className="form-title">
        <div>
          <h2>
            {product
              ? "Edit Product"
              : "Add Product"}
          </h2>

          <p>
            Manage product and inventory
            information.
          </p>
        </div>
      </div>

      <div className="two-column">
        <div>
          <label>Product Name *</label>

          <input
            value={form.name}
            onChange={(e) =>
              update(
                "name",
                e.target.value
              )
            }
            placeholder="Product name"
          />
        </div>

        <div>
          <label>SKU / Code *</label>

          <input
            value={form.sku}
            onChange={(e) =>
              update(
                "sku",
                e.target.value
                  .toUpperCase()
              )
            }
            placeholder="SKU-001"
          />
        </div>
      </div>

      <div className="two-column">
        <div>
          <label>Category *</label>

          <input
            value={form.category}
            onChange={(e) =>
              update(
                "category",
                e.target.value
              )
            }
            placeholder="Category"
          />
        </div>

        <div>
          <label>Warehouse *</label>

          <input
            value={form.warehouse}
            onChange={(e) =>
              update(
                "warehouse",
                e.target.value
              )
            }
            placeholder="Main Warehouse"
          />
        </div>
      </div>

      <div className="three-column">
        <div>
          <label>Unit Price *</label>

          <input
            type="number"
            min="0"
            value={form.unitPrice}
            onChange={(e) =>
              update(
                "unitPrice",
                e.target.value
              )
            }
          />
        </div>

        <div>
          <label>Current Stock</label>

          <input
            type="number"
            min="0"
            value={form.currentStock}
            onChange={(e) =>
              update(
                "currentStock",
                e.target.value
              )
            }
          />
        </div>

        <div>
          <label>Minimum Stock</label>

          <input
            type="number"
            min="0"
            value={form.minStock}
            onChange={(e) =>
              update(
                "minStock",
                e.target.value
              )
            }
          />
        </div>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="form-actions">
        <Button
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          {loading
            ? "Saving..."
            : "Save Product"}
        </Button>
      </div>
    </form>
  );
}