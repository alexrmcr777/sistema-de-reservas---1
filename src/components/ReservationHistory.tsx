import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Calendar as CalendarIcon, Clock, Users, MapPin, Hash, User, Phone, Edit, Trash2, CheckCircle2, Clock3 } from 'lucide-react';
import { format, parseISO, isPast } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner@2.0.3';
import type { Reservation } from '../App';

export function ReservationHistory() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = () => {
    const stored = localStorage.getItem('reservations');
    if (stored) {
      const parsed: Reservation[] = JSON.parse(stored);
      // Update status based on date
      const updated = parsed.map(res => ({
        ...res,
        status: isPast(parseISO(`${res.date}T${res.time}`)) ? 'concluido' as const : 'en proceso' as const
      }));
      setReservations(updated);
      localStorage.setItem('reservations', JSON.stringify(updated));
    }
  };

  const handleDelete = (id: string) => {
    const updated = reservations.filter(res => res.id !== id);
    localStorage.setItem('reservations', JSON.stringify(updated));
    setReservations(updated);
    toast.success('Reserva eliminada exitosamente');
  };

  const handleEdit = (reservation: Reservation) => {
    setEditingReservation(reservation);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = (updatedReservation: Reservation) => {
    const updated = reservations.map(res =>
      res.id === updatedReservation.id ? updatedReservation : res
    );
    localStorage.setItem('reservations', JSON.stringify(updated));
    setReservations(updated);
    setIsEditDialogOpen(false);
    toast.success('Reserva actualizada exitosamente');
  };

  const sortedReservations = [...reservations].sort((a, b) => {
    const dateA = parseISO(`${a.date}T${a.time}`);
    const dateB = parseISO(`${b.date}T${b.time}`);
    return dateB.getTime() - dateA.getTime();
  });

  if (reservations.length === 0) {
    return (
      <Card className="max-w-4xl mx-auto shadow-lg border-slate-200">
        <CardContent className="pt-10 pb-10 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center">
              <Clock3 className="w-10 h-10 text-slate-400" />
            </div>
            <div>
              <h3 className="text-slate-900 mb-2">No hay reservas</h3>
              <p className="text-slate-600">Aún no has realizado ninguna reserva</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="shadow-lg border-slate-200">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Historial de Reservas</CardTitle>
          <CardDescription>Gestiona tus reservas</CardDescription>
        </CardHeader>
      </Card>

      <div className="space-y-4">
        {sortedReservations.map((reservation) => (
          <Card key={reservation.id} className="shadow-md border-slate-200 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <User className="w-4 h-4 text-slate-500" />
                        <span className="text-slate-900">{reservation.customerName}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Phone className="w-4 h-4" />
                        <span>{reservation.customerPhone}</span>
                      </div>
                    </div>
                    <Badge
                      variant={reservation.status === 'concluido' ? 'secondary' : 'default'}
                      className={reservation.status === 'concluido' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                    >
                      {reservation.status === 'concluido' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Concluido
                        </>
                      ) : (
                        <>
                          <Clock3 className="w-3 h-3 mr-1" />
                          En Proceso
                        </>
                      )}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-slate-600">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{format(parseISO(reservation.date), 'PPP', { locale: es })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{reservation.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{reservation.guests} {reservation.guests === 1 ? 'persona' : 'personas'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Hash className="w-4 h-4" />
                      <span>Mesa {reservation.tableNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                      <MapPin className="w-4 h-4" />
                      <span>{reservation.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2">
                  <Dialog open={isEditDialogOpen && editingReservation?.id === reservation.id} onOpenChange={(open) => {
                    setIsEditDialogOpen(open);
                    if (!open) setEditingReservation(null);
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(reservation)}
                        disabled={reservation.status === 'concluido'}
                        className="gap-2"
                      >
                        <Edit className="w-4 h-4" />
                        Editar
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Editar Reserva</DialogTitle>
                        <DialogDescription>Modifica los detalles de tu reserva</DialogDescription>
                      </DialogHeader>
                      {editingReservation && (
                        <EditReservationForm
                          reservation={editingReservation}
                          onSave={handleSaveEdit}
                          onCancel={() => setIsEditDialogOpen(false)}
                        />
                      )}
                    </DialogContent>
                  </Dialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm" className="gap-2">
                        <Trash2 className="w-4 h-4" />
                        Eliminar
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>¿Eliminar reserva?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta acción no se puede deshacer. La reserva será eliminada permanentemente.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(reservation.id)}>
                          Eliminar
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

interface EditReservationFormProps {
  reservation: Reservation;
  onSave: (reservation: Reservation) => void;
  onCancel: () => void;
}

function EditReservationForm({ reservation, onSave, onCancel }: EditReservationFormProps) {
  const [date, setDate] = useState<Date>(parseISO(reservation.date));
  const [time, setTime] = useState(reservation.time);
  const [guests, setGuests] = useState(reservation.guests.toString());
  const [location, setLocation] = useState(reservation.location);
  const [tableNumber, setTableNumber] = useState(reservation.tableNumber);
  const [customerName, setCustomerName] = useState(reservation.customerName);
  const [customerPhone, setCustomerPhone] = useState(reservation.customerPhone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time || !location || !tableNumber || !customerName || !customerPhone) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    const updatedReservation: Reservation = {
      ...reservation,
      date: format(date, 'yyyy-MM-dd'),
      time,
      guests: parseInt(guests),
      location,
      tableNumber,
      customerName,
      customerPhone,
      status: isPast(parseISO(`${format(date, 'yyyy-MM-dd')}T${time}`)) ? 'concluido' : 'en proceso',
    };

    onSave(updatedReservation);
  };

  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00',
    '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'
  ];

  const locations = [
    'Sede Centro Histórico',
    'Sede Zona Rosa',
    'Sede Polanco',
    'Sede Santa Fe'
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="edit-customerName" className="flex items-center gap-2">
            <User className="w-4 h-4 text-slate-500" />
            Nombre Completo
          </Label>
          <Input
            id="edit-customerName"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-customerPhone" className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-slate-500" />
            Teléfono
          </Label>
          <Input
            id="edit-customerPhone"
            type="tel"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-slate-500" />
            Fecha
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start text-left">
                {format(date, 'PPP', { locale: es })}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(newDate) => newDate && setDate(newDate)}
                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-time" className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-500" />
            Hora
          </Label>
          <Select value={time} onValueChange={setTime} required>
            <SelectTrigger id="edit-time">
              <SelectValue />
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

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="edit-guests" className="flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-500" />
            Número de Personas
          </Label>
          <Select value={guests} onValueChange={setGuests} required>
            <SelectTrigger id="edit-guests">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? 'persona' : 'personas'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-location" className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-500" />
            Sede
          </Label>
          <Select value={location} onValueChange={setLocation} required>
            <SelectTrigger id="edit-location">
              <SelectValue />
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
      </div>

      <div className="space-y-2">
        <Label htmlFor="edit-tableNumber" className="flex items-center gap-2">
          <Hash className="w-4 h-4 text-slate-500" />
          Número de Mesa
        </Label>
        <Select value={tableNumber} onValueChange={setTableNumber} required>
          <SelectTrigger id="edit-tableNumber">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
              <SelectItem key={num} value={num.toString()}>
                Mesa {num}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
          Guardar Cambios
        </Button>
      </div>
    </form>
  );
}
