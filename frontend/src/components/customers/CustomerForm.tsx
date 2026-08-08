import { FormEvent, useState } from "react";
import {
  createCustomer,
  updateCustomer
} from "../../api/customer.api";
import { Customer } from "../../types";
import Button from "../common/Button";

interface Props {
  customer?: Customer | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CustomerForm({
  customer,
  onSuccess,
  onCancel
}: Props) {
  const [form, setForm] = useState({
    name: customer?.name || "",
    mobile: customer?.mobile || "",
    email: customer?.email || "",
    businessName:
      customer?.businessName || "",
    gstNumber: customer?.gstNumber || "",
    type: customer?.type || "RETAIL",
    address: customer?.address || "",
    status: customer?.status || "LEAD",
    followUpDate:
      customer?.followUpDate
        ? customer.followUpDate.slice(0, 10)
        : "",
    notes: customer?.notes || ""
  });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  function update(
    field: string,
    value: string
  ) {
    setForm((prev) => ({
      ...prev,
      [field]: value
    }));
  }

  async function submit(
    event: FormEvent
  ) {
    event.preventDefault();

    setError("");

    if (
      !form.name ||
      !form.mobile ||
      !form.businessName ||
      !form.address
    ) {
      setError(
        "Please fill all required fields"
      );
      return;
    }

    try {
      setLoading(true);

      if (customer) {
        await updateCustomer(
          customer.id,
          form
        );
      } else {
        await createCustomer(form);
      }

      onSuccess();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to save customer"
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
            {customer
              ? "Edit Customer"
              : "Add Customer"}
          </h2>

          <p>
            Manage customer information and CRM
            details.
          </p>
        </div>
      </div>

      <div className="two-column">
        <div>
          <label>Customer Name *</label>

          <input
            value={form.name}
            onChange={(e) =>
              update(
                "name",
                e.target.value
              )
            }
            placeholder="Enter customer name"
          />
        </div>

        <div>
          <label>Mobile Number *</label>

          <input
            value={form.mobile}
            onChange={(e) =>
              update(
                "mobile",
                e.target.value
              )
            }
            placeholder="9876543210"
          />
        </div>
      </div>

      <div className="two-column">
        <div>
          <label>Email</label>

          <input
            type="email"
            value={form.email}
            onChange={(e) =>
              update(
                "email",
                e.target.value
              )
            }
            placeholder="customer@email.com"
          />
        </div>

        <div>
          <label>Business Name *</label>

          <input
            value={form.businessName}
            onChange={(e) =>
              update(
                "businessName",
                e.target.value
              )
            }
            placeholder="Business name"
          />
        </div>
      </div>

      <div className="two-column">
        <div>
          <label>GST Number</label>

          <input
            value={form.gstNumber}
            onChange={(e) =>
              update(
                "gstNumber",
                e.target.value
              )
            }
            placeholder="GSTIN"
          />
        </div>

        <div>
          <label>Customer Type</label>

          <select
            value={form.type}
            onChange={(e) =>
              update(
                "type",
                e.target.value
              )
            }
          >
            <option value="RETAIL">
              Retail
            </option>

            <option value="WHOLESALE">
              Wholesale
            </option>

            <option value="DISTRIBUTOR">
              Distributor
            </option>
          </select>
        </div>
      </div>

      <div className="two-column">
        <div>
          <label>Status</label>

          <select
            value={form.status}
            onChange={(e) =>
              update(
                "status",
                e.target.value
              )
            }
          >
            <option value="LEAD">
              Lead
            </option>

            <option value="ACTIVE">
              Active
            </option>

            <option value="INACTIVE">
              Inactive
            </option>
          </select>
        </div>

        <div>
          <label>Follow-up Date</label>

          <input
            type="date"
            value={form.followUpDate}
            onChange={(e) =>
              update(
                "followUpDate",
                e.target.value
              )
            }
          />
        </div>
      </div>

      <div>
        <label>Address *</label>

        <textarea
          rows={3}
          value={form.address}
          onChange={(e) =>
            update(
              "address",
              e.target.value
            )
          }
          placeholder="Customer address"
        />
      </div>

      <div>
        <label>Notes</label>

        <textarea
          rows={3}
          value={form.notes}
          onChange={(e) =>
            update(
              "notes",
              e.target.value
            )
          }
          placeholder="Additional notes"
        />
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

        <Button
          type="submit"
        >
          {loading
            ? "Saving..."
            : "Save Customer"}
        </Button>
      </div>
    </form>
  );
}