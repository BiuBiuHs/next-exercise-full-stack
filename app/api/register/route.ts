import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { withApiLogging } from '@/lib/api-logger';

export const POST = withApiLogging(async (req) => {
  const body = await req.json().catch(() => null);
  const username = typeof body?.username === 'string' ? body.username.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (username.length < 3 || password.length < 6) {
    return NextResponse.json({ error: '用户名至少 3 位，密码至少 6 位' }, { status: 400 });
  }

  const exists = await prisma.user.findUnique({ where: { username } });
  if (exists) {
    return NextResponse.json({ error: '用户名已存在' }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: { username, passwordHash: await hash(password, 12) },
    select: { id: true, username: true },
  });

  return NextResponse.json({ user }, { status: 201 });
});