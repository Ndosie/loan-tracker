import { useAuth } from "../context/AuthContext";
import { deleteCustomer, getCustomers } from "../services/customer.service";
import { Form, Link, useLoaderData, redirect } from "react-router-dom";
import { Search } from "lucide-react";
import { useState } from "react";

export async function loader() {
  const customers = await getCustomers();
  return { customers };
}

export async function action({ request }) {
  const formData = await request.formData();
  await deleteCustomer(formData.get("customer_id"), formData.get("user_id"));
  alert("The request has been sent for approval");
  return redirect("/customers");
}

export default function Customers() {
  const { customers } = useLoaderData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Customers</h2>
        <div className="relative w-full max-w-md">
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search customers by name or phone"
            className="w-full rounded-lg  bg-white border border-gray-200 py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
          />

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>

        <Link to="new" className="btn btn-primary w-full sm:w-auto text-center">
          + Add Customer
        </Link>
      </div>
      {customers.length === 0 ? (
        <p className="p-3 text-sm text-gray-500 text-center">No customers</p>
      ) : (
        <div className="bg-white shadow rounded-2xl p-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="p-3">Name</th>
                <th className="p-3">Nida</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Address</th>
                <th className="p-3">Documents</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((c) => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{c.name}</td>
                  <td className="p-3">{c.nida}</td>
                  <td className="p-3">{c.phone}</td>
                  <td className="p-3">{c.address}</td>
                  <td className="p-3">
                    <a
                      href={c.documents}
                      target="_blank"
                      className="px-3 py-1 text-xs bg-blue-500 text-white rounded"
                    >
                      View
                    </a>
                  </td>
                  <td className="space-x-2">
                    <Link
                      to={`/customers/${c.id}/edit`}
                      className="px-3 py-1 text-xs bg-blue-500 text-white rounded"
                    >
                      Edit
                    </Link>
                    <Form
                      className="inline"
                      method="post"
                      action="delete"
                      onSubmit={(e) => {
                        if (
                          !confirm(
                            "Please confirm you want to delete this customer.",
                          )
                        ) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <input type="hidden" name="customer_id" value={c.id} />
                      <input type="hidden" name="user_id" value={user.id} />
                      <button
                        type="submit"
                        className="px-3 py-1 text-xs bg-red-500 text-white rounded"
                      >
                        Delete
                      </button>
                    </Form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
