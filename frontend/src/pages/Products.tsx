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
  getProducts
} from "../api/product.api";

import {
  Product
} from "../types";

import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import ProductForm from "../components/products/ProductForm";
import ProductTable from "../components/products/ProductTable";

export default function Products() {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [open, setOpen] =
    useState(false);

  const [selected, setSelected] =
    useState<Product | null>(null);

  const loadProducts =
    useCallback(async () => {
      try {
        setLoading(true);

        const result =
          await getProducts(search);

        setProducts(result.data);
      } finally {
        setLoading(false);
      }
    }, [search]);

  useEffect(() => {
    const timer = setTimeout(
      loadProducts,
      300
    );

    return () =>
      clearTimeout(timer);
  }, [loadProducts]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="page-header-row">
        <div>
          <p className="eyebrow">
            INVENTORY
          </p>

          <h1>Products</h1>

          <p>
            Manage products and warehouse
            stock.
          </p>
        </div>

        <Button
          onClick={() => {
            setSelected(null);
            setOpen(true);
          }}
        >
          <Plus size={17} />
          Add Product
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
              placeholder="Search products or SKU..."
            />
          </div>

          <button
            className="icon-button"
            onClick={loadProducts}
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <div className="loading">
            Loading products...
          </div>
        ) : (
          <ProductTable
            products={products}
            onEdit={(product) => {
              setSelected(product);
              setOpen(true);
            }}
          />
        )}
      </div>

      <Modal
        open={open}
        onClose={() =>
          setOpen(false)
        }
      >
        <ProductForm
          product={selected}
          onCancel={() =>
            setOpen(false)
          }
          onSuccess={() => {
            setOpen(false);
            loadProducts();
          }}
        />
      </Modal>
    </motion.div>
  );
}