import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar as CalendarIcon, Clock, Users, MapPin, Hash, User, Phone, Sparkles, Star, Wine } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner@2.0.3';
import type { Reservation } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ReservationFormProps {
  onSuccess?: () => void;
}

export function ReservationForm({ onSuccess }: ReservationFormProps) {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const [location, setLocation] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time || !location || !tableNumber || !customerName || !customerPhone) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    const reservation: Reservation = {
      id: crypto.randomUUID(),
      date: format(date, 'yyyy-MM-dd'),
      time,
      guests: parseInt(guests),
      location,
      tableNumber,
      customerName,
      customerPhone,
      status: 'en proceso',
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    const existingReservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    localStorage.setItem('reservations', JSON.stringify([...existingReservations, reservation]));

    toast.success('¡Reserva creada exitosamente!');

    // Reset form
    setDate(undefined);
    setTime('');
    setGuests('2');
    setLocation('');
    setTableNumber('');
    setCustomerName('');
    setCustomerPhone('');

    onSuccess?.();
  };

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
    '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'
  ];

  const locations = [
    'Sede Centro Histórico',
    'Sede Zona Rosa',
    'Sede Polanco',
    'Sede Santa Fe'
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Hero Section with Large Featured Image */}
      <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-2xl">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1600377000248-7c8e84c436c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHJlc3RhdXJhbnQlMjBkaW5uZXJ8ZW58MXx8fHwxNzYyNDcxOTU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Cena romántica en restaurante"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-pink-900/70 to-orange-900/80" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" />
              <h1 className="text-white">Reserva tu Experiencia</h1>
              <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" />
            </div>
            <p className="text-white/90 text-xl mb-8">
              Disfruta de momentos inolvidables en nuestros exclusivos espacios
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                <span>Ambiente Exclusivo</span>
              </div>
              <div className="flex items-center gap-2">
                <Wine className="w-5 h-5 text-pink-300" />
                <span>Coctelería Premium</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-300" />
                <span>Eventos Especiales</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="overflow-hidden shadow-lg border-2 border-purple-200 hover:shadow-xl transition-all">
          <div className="relative h-48">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1600971538888-81152c0d609c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5lJTIwZ2xhc3NlcyUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc2MjQ3MTk1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Celebración con vinos"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white mb-1">Celebraciones</h3>
              <p className="text-white/90 text-sm">Momentos especiales</p>
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden shadow-lg border-2 border-pink-200 hover:shadow-xl transition-all">
          <div className="relative h-48">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1718939041024-5359d343441d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZGluaW5nJTIwYW1iaWFuY2V8ZW58MXx8fHwxNzYyNDcxOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Ambiente elegante"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-900/70 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white mb-1">Ambiente Premium</h3>
              <p className="text-white/90 text-sm">Diseño exclusivo</p>
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden shadow-lg border-2 border-orange-200 hover:shadow-xl transition-all">
          <div className="relative h-48">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1697378006953-40c5bb9e6ca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwb3V0ZG9vciUyMHBhdGlvfGVufDF8fHx8MTc2MjQ3MTk1OHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Patio al aire libre"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-orange-900/70 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white mb-1">Espacios Abiertos</h3>
              <p className="text-white/90 text-sm">Terrazas y jardines</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Reservation Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Side Image */}
        <div className="hidden lg:block">
          <Card className="overflow-hidden shadow-xl h-full border-2 border-gradient-to-br from-purple-200 to-pink-200">
            <div className="relative h-full min-h-[600px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758745474056-ae3a209ce1e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZXhwZXJpZW5jZXxlbnwxfHx8fDE3NjIzNzYwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Experiencia gastronómica"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-6 right-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-12 h-12 rounded-full bg-purple-500/80 flex items-center justify-center">
                      <Star className="w-6 h-6 fill-white" />
                    </div>
                    <div>
                      <p className="text-sm text-white/80">Calificación</p>
                      <p className="text-white">5.0 Estrellas</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-12 h-12 rounded-full bg-pink-500/80 flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/80">Capacidad</p>
                      <p className="text-white">Hasta 68 personas</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-12 h-12 rounded-full bg-orange-500/80 flex items-center justify-center">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/80">Horarios</p>
                      <p className="text-white">08:00 - 22:30</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <Card className="shadow-2xl border-2 border-gradient-to-br from-purple-200 via-pink-200 to-orange-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 border-b-2 border-purple-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <CalendarIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-slate-900 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Nueva Reserva
                  </CardTitle>
                  <CardDescription>Completa los datos para reservar tu mesa</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Customer Information */}
                <div className="space-y-4 p-6 rounded-xl bg-gradient-to-br from-purple-50/50 to-pink-50/50 border-2 border-purple-100">
                  <div className="flex items-center gap-2 mb-4">
                    <User className="w-5 h-5 text-purple-600" />
                    <h3 className="text-slate-900">Información Personal</h3>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="customerName" className="flex items-center gap-2">
                        <User className="w-4 h-4 text-purple-500" />
                        Nombre Completo
                      </Label>
                      <Input
                        id="customerName"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Juan Pérez"
                        className="border-purple-200 focus:border-purple-400"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customerPhone" className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-purple-500" />
                        Teléfono
                      </Label>
                      <Input
                        id="customerPhone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+51 987 654 321"
                        className="border-purple-200 focus:border-purple-400"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Date and Time */}
                <div className="space-y-4 p-6 rounded-xl bg-gradient-to-br from-pink-50/50 to-orange-50/50 border-2 border-pink-100">
                  <div className="flex items-center gap-2 mb-4">
                    <CalendarIcon className="w-5 h-5 text-pink-600" />
                    <h3 className="text-slate-900">Fecha y Hora</h3>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-pink-500" />
                        Fecha
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left border-pink-200 hover:border-pink-400"
                          >
                            {date ? format(date, 'PPP', { locale: es }) : 'Selecciona una fecha'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time" className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-pink-500" />
                        Hora
                      </Label>
                      <Select value={time} onValueChange={setTime} required>
                        <SelectTrigger id="time" className="border-pink-200 focus:border-pink-400">
                          <SelectValue placeholder="Selecciona hora" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>
                              {slot}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Location Details */}
                <div className="space-y-4 p-6 rounded-xl bg-gradient-to-br from-orange-50/50 to-yellow-50/50 border-2 border-orange-100">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    <h3 className="text-slate-900">Detalles de Ubicación</h3>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="guests" className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-orange-500" />
                        Personas
                      </Label>
                      <Select value={guests} onValueChange={setGuests} required>
                        <SelectTrigger id="guests" className="border-orange-200 focus:border-orange-400">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 68 }, (_, i) => i + 1).map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? 'persona' : 'personas'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        Sede
                      </Label>
                      <Select value={location} onValueChange={setLocation} required>
                        <SelectTrigger id="location" className="border-orange-200 focus:border-orange-400">
                          <SelectValue placeholder="Selecciona sede" />
                        </SelectTrigger>
                        <SelectContent>
                          {locations.map((loc) => (
                            <SelectItem key={loc} value={loc}>
                              {loc}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tableNumber" className="flex items-center gap-2">
                        <Hash className="w-4 h-4 text-orange-500" />
                        Mesa
                      </Label>
                      <Select value={tableNumber} onValueChange={setTableNumber} required>
                        <SelectTrigger id="tableNumber" className="border-orange-200 focus:border-orange-400">
                          <SelectValue placeholder="Selecciona mesa" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 45 }, (_, i) => i + 1).map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              Mesa {num}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 hover:from-purple-700 hover:via-pink-700 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all py-6"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Confirmar Reserva
                  <Sparkles className="w-5 h-5 ml-2" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
