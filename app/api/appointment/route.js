import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'appointments.json');

function readData() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(FILE)) return [];
  try { return JSON.parse(fs.readFileSync(FILE, 'utf-8')); } catch { return []; }
}

function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, service, date, time } = body;

    if (!name || !phone || !service || !date || !time) {
      return NextResponse.json(
        { success: false, message: 'Please fill all required fields.' },
        { status: 400 }
      );
    }

    const appointments = readData();
    const newAppointment = {
      id: randomUUID(),
      ...body,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    appointments.push(newAppointment);
    writeData(appointments);

    return NextResponse.json({
      success: true,
      message: 'Appointment booked successfully! We will confirm your slot shortly.',
      appointmentId: newAppointment.id,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: 'Server error. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(readData());
}
