import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const kartu = await prisma.KartuGame.findUnique({
      where: { id },
    });
    
    if (!kartu) {
      return NextResponse.json(
        { error: 'Kartu tidak ditemukan' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(kartu);
  } catch (error) {
    console.error('Error menemukan data kartu:', error);
    return NextResponse.json(
      { error: 'Gagal menemukan data kartu' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { nama, kekuatan, desc } = await req.json();
    
    const kartuUp = await prisma.KartuGame.update({
      where: { id },
      data: {
        nama,
        kekuatan: parseInt(kekuatan),
        desc,
      },
    });
    
    return NextResponse.json(kartuUp);
  } catch (error) {
    console.error('Error update data kartu:', error);
    return NextResponse.json(
      { error: 'Gagal update kartu' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.KartuGame.delete({
      where: { id },
    });
    
    return NextResponse.json({ message: 'Kartu berhasil di Delete' });
  } catch (error) {
    console.error('Error delete kartu:', error);
    return NextResponse.json(
      { error: 'Gagal delete kartu' },
      { status: 500 }
    );
  }
}