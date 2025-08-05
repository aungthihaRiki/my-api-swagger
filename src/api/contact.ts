import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';

/**
 * @swagger
 * /api/contact:
 *   get:
 *     description: Get all contact
 *     responses:
 *       200:
 *         description: Success
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const contact = await prisma.user.findMany();
    return res.status(200).json(contact);
  }

  if (req.method === 'POST') {
    const { name, email } = req.body;
    const newContact = await prisma.user.create({ data: { name, email } });
    return res.status(201).json(newContact);
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
