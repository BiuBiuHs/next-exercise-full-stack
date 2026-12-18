import { NextResponse } from 'next/server';
import { compare } from 'bcryptjs';
import { SignJWT } from 'jose';
import { prisma } from '@/lib/prisma';
import { withApiLogging } from '@/lib/api-logger';

const secret = new TextEncoder().encode(process.env.AUTH_SECRET!);

export const POST = withApiLogging(async (req) => {
  const body = await req.json().catch(() => null);
  const username = typeof body?.username === 'string' ? body.username.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!username || !password) {
    return NextResponse.json({ error: '用户名和密码不能为空' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { username } });
  // 用户不存在与密码错误返回同一提示，避免用户名枚举
  if (!user || !(await compare(password, user.passwordHash))) {
    return NextResponse.json({ error: '用户名或密码错误' }, { status: 401 });
  }

  const token = await new SignJWT({ uid: user.id, username: user.username })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);

  const res = NextResponse.json({ user: { id: user.id, username: user.username } });
  res.cookies.set('session', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
});