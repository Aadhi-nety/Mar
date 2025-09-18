import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { prisma } from '../utils/database';

// DEBUG: Check if this file is being loaded
console.log('✅ tourController.ts is being loaded');

export const getTours = async (req: Request, res: Response) => {
  console.log('getTours function called');
  try {
    const userId = (req as any).user.userId;
    const tours = await prisma.tour.findMany({
      where: { userId },
      include: { steps: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(tours);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getTour = async (req: Request, res: Response) => {
  console.log('getTour function called');
  try {
    const { id } = req.params;
    const tour = await prisma.tour.findUnique({
      where: { id },
      include: { steps: { orderBy: { order: 'asc' } } }
    });

    if (!tour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    // Increment view count if it's a public tour
    if (tour.isPublic) {
      await prisma.tour.update({
        where: { id },
        data: { views: { increment: 1 } }
      });
    }

    res.json(tour);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createTour = async (req: Request, res: Response) => {
  console.log('createTour function called');
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const userId = (req as any).user.userId;
    const { title, description, isPublic, steps } = req.body;

    const tour = await prisma.tour.create({
      data: {
        title,
        description,
        isPublic: isPublic || false,
        userId,
        steps: {
          create: steps.map((step: any, index: number) => ({
            title: step.title,
            description: step.description,
            imageUrl: step.imageUrl,
            order: index
          }))
        }
      },
      include: { steps: true }
    });

    res.status(201).json(tour);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateTour = async (req: Request, res: Response) => {
  console.log('updateTour function called');
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const userId = (req as any).user.userId;
    const { id } = req.params;
    const { title, description, isPublic, steps } = req.body;

    // Verify user owns the tour
    const existingTour = await prisma.tour.findFirst({
      where: { id, userId }
    });

    if (!existingTour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    // Delete existing steps
    await prisma.step.deleteMany({ where: { tourId: id } });

    // Update tour with new steps
    const tour = await prisma.tour.update({
      where: { id },
      data: {
        title,
        description,
        isPublic: isPublic || false,
        steps: {
          create: steps.map((step: any, index: number) => ({
            title: step.title,
            description: step.description,
            imageUrl: step.imageUrl,
            order: index
          }))
        }
      },
      include: { steps: true }
    });

    res.json(tour);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteTour = async (req: Request, res: Response) => {
  console.log('deleteTour function called');
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    // Verify user owns the tour
    const tour = await prisma.tour.findFirst({
      where: { id, userId }
    });

    if (!tour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    await prisma.tour.delete({ where: { id } });

    res.json({ message: 'Tour deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};