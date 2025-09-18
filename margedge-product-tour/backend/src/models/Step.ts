export interface Step {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  order: number;
  tourId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateStepInput {
  title: string;
  description?: string;
  imageUrl?: string;
  order: number;
}

export interface UpdateStepInput {
  id?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  order?: number;
}

export interface StepResponse {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  order: number;
  tourId: string;
  createdAt: Date;
  updatedAt: Date;
}

export const stepToResponse = (step: Step): StepResponse => {
  return {
    id: step.id,
    title: step.title,
    description: step.description,
    imageUrl: step.imageUrl,
    order: step.order,
    tourId: step.tourId,
    createdAt: step.createdAt,
    updatedAt: step.updatedAt
  };
};