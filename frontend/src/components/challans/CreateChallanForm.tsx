import {
  FormEvent,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  CheckCircle2,
  FileText,
  PackagePlus
} from "lucide-react";

import { motion } from "framer-motion";

import {
  getCustomers
} from "../../api/customer.api";

import {
  getProducts
} from "../../api/product.api";

import {
  createChallan
} from "../../api/challan.api";

import {
  Customer,
  Product
} from "../../types";

import Button from "../common/Button";

import ChallanItemRow, {
  SelectedChallanItem
} from "./ChallanItemRow";

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CreateChallanForm({
  onSuccess,
  onCancel
}: Props) {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [products, setProducts] =
    useState<Product[]>([]);

  const [customerId, setCustomerId] =
    useState("");

  const [items, setItems] =
    useState<SelectedChallanItem[]>([]);

  const [productId, setProductId] =
    useState("");

  const [status, setStatus] =
    useState<
      "DRAFT" | "CONFIRMED"
    >("DRAFT");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    async function load() {
      try {
        const [
          customersResult,
          productsResult
        ] = await Promise.all([
          getCustomers("", 1),
          getProducts("", 1)
        ]);

        setCustomers(
          customersResult.data
        );

        setProducts(
          productsResult.data
        );
      } catch (error) {
        console.error(error);
      }
    }

    load();
  }, []);

  const selectedProduct =
    products.find(
      (product) =>
        product.id ===
        Number(productId)
    );

  function addProduct() {
    if (!selectedProduct) {
      return;
    }

    if (
      selectedProduct.currentStock <= 0
    ) {
      setError(
        "This product has no available stock."
      );
      return;
    }

    const existing =
      items.find(
        (item) =>
          item.productId ===
          selectedProduct.id
      );

    if (existing) {
      setItems((prev) =>
        prev.map((item) =>
          item.productId ===
          selectedProduct.id
            ? {
                ...item,
                quantity:
                  Math.min(
                    selectedProduct.currentStock,
                    item.quantity + 1
                  )
              }
            : item
        )
      );
    } else {
      setItems((prev) => [
        ...prev,
        {
          productId:
            selectedProduct.id,
          productName:
            selectedProduct.name,
          sku: selectedProduct.sku,
          unitPrice:
            selectedProduct.unitPrice,
          quantity: 1
        }
      ]);
    }

    setProductId("");
    setError("");
  }

  function updateQuantity(
    productId: number,
    quantity: number
  ) {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity
            }
          : item
      )
    );
  }

  function removeItem(
    productId: number
  ) {
    setItems((prev) =>
      prev.filter(
        (item) =>
          item.productId !==
          productId
      )
    );
  }

  const totalQuantity =
    useMemo(
      () =>
        items.reduce(
          (sum, item) =>
            sum + item.quantity,
          0
        ),
      [items]
    );

  const totalAmount =
    useMemo(
      () =>
        items.reduce(
          (sum, item) =>
            sum +
            item.unitPrice *
              item.quantity,
          0
        ),
      [items]
    );

  async function submit(
    e: FormEvent
  ) {
    e.preventDefault();

    setError("");

    if (!customerId) {
      setError(
        "Please select a customer."
      );
      return;
    }

    if (!items.length) {
      setError(
        "Please add at least one product."
      );
      return;
    }

    try {
      setLoading(true);

      await createChallan({
        customerId:
          Number(customerId),

        status,

        items: items.map(
          (item) => ({
            productId:
              item.productId,
            quantity:
              item.quantity
          })
        )
      });

      onSuccess();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to create challan."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="challan-form"
      onSubmit={submit}
    >
      <div className="challan-heading">
        <div>
          <div className="eyebrow">
            SALES
          </div>

          <h2>
            Create Sales Challan
          </h2>

          <p>
            Select a customer and add
            products to create a challan.
          </p>
        </div>

        <div className="challan-number-preview">
          <FileText size={18} />

          <span>
            Auto-generated
          </span>
        </div>
      </div>

      <div className="challan-section">
        <label>Customer *</label>

        <select
          value={customerId}
          onChange={(e) =>
            setCustomerId(
              e.target.value
            )
          }
        >
          <option value="">
            Select customer
          </option>

          {customers.map(
            (customer) => (
              <option
                key={customer.id}
                value={customer.id}
              >
                {customer.name} —{" "}
                {customer.businessName}
              </option>
            )
          )}
        </select>
      </div>

      <div className="challan-section">
        <div className="section-heading">
          <div>
            <h3>Products</h3>

            <p>
              Add products and specify
              quantities.
            </p>
          </div>

          <PackagePlus
            size={20}
          />
        </div>

        <div className="product-selector">
          <select
            value={productId}
            onChange={(e) =>
              setProductId(
                e.target.value
              )
            }
          >
            <option value="">
              Select product
            </option>

            {products.map(
              (product) => (
                <option
                  key={product.id}
                  value={product.id}
                  disabled={
                    product.currentStock <=
                    0
                  }
                >
                  {product.name} —{" "}
                  {product.sku} — Stock:{" "}
                  {
                    product.currentStock
                  }
                </option>
              )
            )}
          </select>

          <Button
            type="button"
            onClick={addProduct}
          >
            <PackagePlus
              size={16}
            />
            Add Product
          </Button>
        </div>

        <div className="challan-items">
          {items.length === 0 ? (
            <div className="empty-items">
              <PackagePlus
                size={25}
              />

              <p>
                No products added yet
              </p>
            </div>
          ) : (
            items.map((item) => {
              const product =
                products.find(
                  (p) =>
                    p.id ===
                    item.productId
                );

              return (
                <motion.div
                  key={item.productId}
                  initial={{
                    opacity: 0,
                    scale: .98
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                >
                  <ChallanItemRow
                    item={item}
                    product={product}
                    onChange={(
                      quantity
                    ) =>
                      updateQuantity(
                        item.productId,
                        quantity
                      )
                    }
                    onRemove={() =>
                      removeItem(
                        item.productId
                      )
                    }
                  />
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      <div className="challan-summary">
        <div>
          <span>
            Total Quantity
          </span>

          <strong>
            {totalQuantity}
          </strong>
        </div>

        <div>
          <span>
            Total Amount
          </span>

          <strong>
            ₹
            {totalAmount.toLocaleString(
              "en-IN"
            )}
          </strong>
        </div>
      </div>

      <div className="challan-section">
        <label>Save As</label>

        <div className="status-selector">
          <button
            type="button"
            className={
              status === "DRAFT"
                ? "selected"
                : ""
            }
            onClick={() =>
              setStatus("DRAFT")
            }
          >
            <FileText size={16} />
            Draft
          </button>

          <button
            type="button"
            className={
              status === "CONFIRMED"
                ? "selected"
                : ""
            }
            onClick={() =>
              setStatus(
                "CONFIRMED"
              )
            }
          >
            <CheckCircle2
              size={16}
            />
            Confirm & Deduct Stock
          </button>
        </div>

        {status === "CONFIRMED" && (
          <div className="warning-box">
            Confirming this challan will
            immediately reduce the selected
            products from inventory.
          </div>
        )}
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="form-actions">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Creating..."
            : status === "CONFIRMED"
            ? "Confirm Challan"
            : "Save Draft"}
        </Button>
      </div>
    </form>
  );
}