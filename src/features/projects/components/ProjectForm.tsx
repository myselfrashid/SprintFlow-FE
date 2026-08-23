"use client";

import { useState, type FormEvent } from "react";

import { isProjectKeyAvailable, normalizeProjectKey } from "@/src/features/projects/utils/projectValidation";
import type { CreateProjectInput } from "@/src/types/project";
import type { Project } from "@/src/types/project";

interface ProjectFormProps {
  projects: Pick<Project, "key">[];
  onSubmit: (project: CreateProjectInput) => void;
  onCancel: () => void;
}

const colors = ["#7c3aed", "#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#06b6d4"];

const ProjectForm = ({ projects, onSubmit, onCancel }: ProjectFormProps) => {
  const [name, setName] = useState("");
  const [key, setKey] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(colors[0]);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Project name is required.");
      return;
    }

    if (!key.trim()) {
      setError("Project key is required.");
      return;
    }

    if (!isProjectKeyAvailable(projects, key)) {
      setError("Project key must be unique.");
      return;
    }

    onSubmit({
      name: name.trim(),
      key: normalizeProjectKey(key),
      description: description.trim(),
      color,
    });
  };

  const inputClassName =
    "mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light";

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_9rem]">
        <label className="text-sm font-medium text-text-secondary">
          Project name
          <input
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError("");
            }}
            className={inputClassName}
            placeholder="Customer Portal"
            autoFocus
          />
        </label>
        <label className="text-sm font-medium text-text-secondary">
          Key
          <input
            value={key}
            onChange={(event) => {
              setKey(event.target.value.replace(/[^a-zA-Z0-9]/g, ""));
              if (error) setError("");
            }}
            className={inputClassName}
            placeholder="CP"
            maxLength={5}
          />
        </label>
      </div>

      <label className="block text-sm font-medium text-text-secondary">
        Description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={`${inputClassName} min-h-24 resize-y`}
          placeholder="What is this project working toward?"
        />
      </label>

      <fieldset>
        <legend className="text-sm font-medium text-text-secondary">Project color</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {colors.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setColor(option)}
              aria-label={`Use project color ${option}`}
              aria-pressed={color === option}
              className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-105 ${
                color === option ? "border-text-primary ring-2 ring-border" : "border-transparent"
              }`}
              style={{ backgroundColor: option }}
            />
          ))}
        </div>
      </fieldset>

      {error && <p className="text-sm text-danger">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-border-subtle pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"
        >
          Create project
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
