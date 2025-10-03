"use client";
import superbase from "@/lib/superbase";
import React, { ChangeEvent, useState, useEffect } from "react";

type Tax = {
  id: string;
  task: string;
  description: string;
};

export default function TaxManager() {
  const [form, setForm] = useState({ task: "", description: "" });
  const [taxes, setTaxes] = useState<Tax[]>([]);
  const [editing, setEditing] = useState({ id: "", description: "" });
  const [showTaxes, setShowsetTaxes] = useState<Tax[]>([]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.task.trim()) return;

    const newTax = {
      id: Date.now().toString(),
      task: form.task.trim(),
      description: form.description.trim(),
    };

    const { error } = await superbase.from("task").insert(newTax).single();

    if (error) {
      console.error(
        "Error Inserting Data in the db try again later",
        error.message
      );
    }

    setForm({ task: "", description: "" });
  }

  async function handleShow() {
    const { error, data } = await superbase
      .from("task")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(
        "Error Inserting Data in the db try again later",
        error.message
      );
    }

    setShowsetTaxes(data ?? []);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleStartEdit(taxItem: Tax) {
    setEditing({ id: taxItem.id, description: taxItem.description });
  }

  function handleCancelEdit() {
    setEditing({ id: "", description: "" });
  }

  function handleEditChange(e: ChangeEvent<HTMLTextAreaElement>) {
    const { value } = e.target;
    setEditing((prev) => ({ ...prev, description: value }));
  }

  async function handleSaveEdit(id: string) {
    const { error } = await superbase
      .from("task")
      .update({ description: editing.description })
      .eq("id", id);
    setEditing({ id: "", description: "" });

    if (error) {
      console.error(
        "Error Inserting Data in the db try again later",
        error.message
      );
    }
  }

  async function handleDelete(id: string) {
    const { error } = await superbase.from("task").delete().eq("id", id);
    setEditing({ id: "", description: "" });

    if (error) {
      console.error(
        "Error Inserting Data in the db try again later",
        error.message
      );
    }
    if (editing.id === id) handleCancelEdit();
  }

  useEffect(() => {
    handleShow();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-900 min-h-max text-white">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 text-white">Tax Manager</h1>
        <p className="text-gray-400">Manage your taxes efficiently</p>
      </div>

      {/* Add Tax Form */}
      <form
        onSubmit={handleAdd}
        className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700"
      >
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label
              className="block text-sm font-medium mb-2 text-gray-300"
              htmlFor="tax"
            >
              Tax Name
            </label>
            <input
              id="tax"
              name="task"
              value={form.task}
              onChange={handleChange}
              placeholder="Enter tax name"
              className="w-full rounded-md bg-gray-700 border border-gray-600 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-2 text-gray-300"
              htmlFor="description"
            >
              Description
            </label>
            <input
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter description"
              className="w-full rounded-md bg-gray-700 border border-gray-600 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors duration-200"
        >
          Add Tax
        </button>
      </form>

      {/* Taxes List */}
      <section className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white">Your Taxes</h2>
          <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
            {showTaxes.length} items
          </span>
        </div>

        {showTaxes.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-500 mb-2">No taxes added yet</div>
            <div className="text-gray-400 text-sm">
              Add your first tax above to get started
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {showTaxes.map((t) => (
              <div
                key={t.id}
                className="bg-gray-750 rounded-md p-4 border border-gray-600"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="font-medium text-white mb-1">{t.task}</div>
                    <div className="text-gray-300 text-sm">
                      {t.description || (
                        <span className="italic text-gray-500">
                          No description
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        editing.id === t.id
                          ? handleSaveEdit(t.id)
                          : handleStartEdit(t)
                      }
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium transition-colors"
                    >
                      {editing.id === t.id ? "Save" : "Edit"}
                    </button>

                    {editing.id === t.id ? (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm font-medium transition-colors"
                      >
                        Cancel
                      </button>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => handleDelete(t.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Edit textarea */}
                {editing.id === t.id ? (
                  <div className="mt-3">
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Edit Description
                    </label>
                    <textarea
                      value={editing.description}
                      onChange={handleEditChange}
                      className="w-full rounded-md bg-gray-700 border border-gray-600 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[80px]"
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
