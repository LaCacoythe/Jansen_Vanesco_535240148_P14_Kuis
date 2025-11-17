import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const kartu = await prisma.KartuGame.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(kartu);
    } catch (error) {
        return NextResponse.json(
            { error: 'Gagal menemukan data kartu' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const { nama, kekuatan, desc } = await request.json();

        const newKartu = await prisma.KartuGame.create({
            data: {
                nama,
                kekuatan: parseInt(kekuatan),
                desc,
            },
        });

        return NextResponse.json(newKartu);
    } catch (error) {
        return NextResponse.json(
            { error: 'Gagal membuat kartu' },
            { status: 500 }
        );
    }
}
