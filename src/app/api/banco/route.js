import { conn } from '../../../libs/mysql';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const result = await conn.query('SELECT * FROM banco LIMIT 1');

    await conn.end();

    if (result.length === 0) {
      return NextResponse.json(
        { message: 'No se encontró información del banco' },
        { status: 404 }
      );
    }

    return NextResponse.json(result[0], { status: 200 });

  } catch (error) {
    console.error('Error al obtener banco:', error);

    return NextResponse.json(
      { message: 'Error del servidor', error: error.message },
      { status: 500 }
    );
  }
}

// PUT (actualizar banco)
export async function PUT(request) {
  try {
    const { banco, telefono, cedula } = await request.json();

    await conn.query(
      `UPDATE banco SET banco=?, telefono=?, cedula=? WHERE id=1`,
      [banco, telefono, cedula]
    );

    return NextResponse.json({ message: 'Banco actualizado' });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}