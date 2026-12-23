// src/app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/utils/prisma';
import { batasiPermintaan } from '@/lib/rate-limit';

/**
 * API route for user registration
 * Handles email/password registration
 *
 * Force dynamic to ensure proper user registration
 */
export const dynamic = 'force-dynamic';

/**
 * POST handler for user registration
 */
export async function POST(request: NextRequest) {
  const terlaluSering = await batasiPermintaan(request, 'daftarAkun');
  if (terlaluSering) return terlaluSering;

  try {
    const { name, email, password } = await request.json();

    // Validate input
    if (![name, email, password].every((v) => typeof v === 'string' && v)) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ message: 'User with this email already exists' }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user in PostgreSQL via Prisma
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        // Email di sini belum diverifikasi, jadi jangan pernah memberi peran lebih dari member.
        role: 'member',
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    return NextResponse.json({ message: 'User registered successfully', user: newUser }, { status: 201 });
  } catch (error) {
    console.error('Error registering user:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
