import {
  Trash2,
  Minus,
  Plus
} from "lucide-react";

import { Product } from "../../types";

export interface SelectedChallanItem {
  productId: number;
  productName: string;
  sku: string;
  unitPrice: number;
  quantity: number;
}

interface Props {
  item: SelectedChallanItem;
  product?: Product;
  onChange: (
    quantity: number
  ) => void;
  onRemove: () => void;
}

export default function ChallanItemRow({
  item,
  product,
  onChange,
  onRemove
}: Props) {
  const maxStock =
    product?.currentStock ?? 0;

  return (
    <div className="challan-item">
      <div className="challan-product">
        <div className="product-icon">
          📦
        </div>

        <div>
          <strong>
            {item.productName}
          </strong>

          <span>
            {item.sku}
          </span>
        </div>
      </div>

      <div className="item-price">
        ₹
        {Number(
          item.unitPrice
        ).toLocaleString("en-IN")}
      </div>

      <div className="quantity-control">
        <button
          type="button"
          disabled={item.quantity <= 1}
          onClick={() =>
            onChange(
              Math.max(
                1,
                item.quantity - 1
              )
            )
          }
        >
          <Minus size={14} />
        </button>

        <input
          type="number"
          min="1"
          max={maxStock}
          value={item.quantity}
          onChange={(e) => {
            const value =
              Number(
                e.target.value
              );

            onChange(
              Math.min(
                Math.max(value, 1),
                maxStock
              )
            );
          }}
        />

        <button
          type="button"
          disabled={
            item.quantity >= maxStock
          }
          onClick={() =>
            onChange(
              Math.min(
                maxStock,
                item.quantity + 1
              )
            )
          }
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="item-total">
        ₹
        {(
          Number(item.unitPrice) *
          item.quantity
        ).toLocaleString("en-IN")}
      </div>

      <button
        type="button"
        className="remove-item"
        onClick={onRemove}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}