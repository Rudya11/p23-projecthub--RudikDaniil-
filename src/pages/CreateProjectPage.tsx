import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import {
  DEFAULT_PROJECT_FORM_VALUES,
  PROJECT_STATUSES,
  projectFormSchema,
  slugifyProjectName,
  type Project,
  type ProjectFormValues,
} from '../features/projects/project';
import { projectsQuery } from '../features/projects/projectsQuery';

export function CreateProjectPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: DEFAULT_PROJECT_FORM_VALUES,
  });

  const descriptionValue = useWatch({
    control,
    name: 'description',
    defaultValue: DEFAULT_PROJECT_FORM_VALUES.description,
  });

  const onSubmit = (values: ProjectFormValues) => {
    const created: Project = {
      id: slugifyProjectName(values.name),
      name: values.name,
      summary: values.summary,
      description: values.description,
      owner: values.owner,
      status: values.status,
    };

    queryClient.setQueryData<Project[]>(
      projectsQuery.queryKey,
      (projects = []) => [
        ...projects.filter((project) => project.id !== created.id),
        created,
      ],
    );

    navigate(`/projects/${created.id}`);
  };

  const handleReset = () => {
    reset(DEFAULT_PROJECT_FORM_VALUES);
  };

  const descriptionDescribedBy = errors.description
    ? 'description-counter description-error'
    : 'description-counter';

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1 className="page-title">Create project</h1>
          <p className="page-subtitle">
            Add a new initiative to the shared ProjectHub catalog.
          </p>
        </div>
      </div>

      <form
        className="card form-card"
        aria-label="Create project"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="field">
          <label htmlFor="project-name">Name</label>
          <input
            id="project-name"
            type="text"
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          {errors.name ? (
            <p id="name-error" className="field__error" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="project-summary">Summary</label>
          <input
            id="project-summary"
            type="text"
            aria-invalid={errors.summary ? 'true' : undefined}
            aria-describedby={errors.summary ? 'summary-error' : undefined}
            {...register('summary')}
          />
          {errors.summary ? (
            <p id="summary-error" className="field__error" role="alert">
              {errors.summary.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="project-description">Description</label>
          <textarea
            id="project-description"
            rows={4}
            aria-invalid={errors.description ? 'true' : undefined}
            aria-describedby={descriptionDescribedBy}
            {...register('description')}
          />
          <p id="description-counter" className="field__hint">
            {descriptionValue.length} / 240
          </p>
          {errors.description ? (
            <p id="description-error" className="field__error" role="alert">
              {errors.description.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="project-owner">Owner</label>
          <input
            id="project-owner"
            type="text"
            aria-invalid={errors.owner ? 'true' : undefined}
            aria-describedby={errors.owner ? 'owner-error' : undefined}
            {...register('owner')}
          />
          {errors.owner ? (
            <p id="owner-error" className="field__error" role="alert">
              {errors.owner.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="project-status">Status</label>
          <select id="project-status" {...register('status')}>
            {PROJECT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            Create project
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={handleReset}
          >
            Reset form
          </button>
        </div>
      </form>
    </div>
  );
}
