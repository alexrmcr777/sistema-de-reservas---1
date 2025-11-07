import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Flame, Leaf, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import type { MenuItem } from '../App';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

const menuCategories = {
  entradas: [
    {
      name: 'Ceviche de Camarón',
      description: 'Camarones frescos marinados en limón con cilantro, cebolla morada y aguacate',
      price: 'S/ 35',
      image: 'https://images.unsplash.com/photo-1626663011519-b42e5ee10056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBjZXZpY2hlJTIwZm9vZHxlbnwxfHx8fDE3NjI0NzA2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      spicy: true,
    },
    {
      name: 'Tabla de Quesos',
      description: 'Selección de quesos artesanales con mermelada de higo y frutos secos',
      price: 'S/ 42',
      image: 'https://images.unsplash.com/photo-1637179439469-fe587a605605?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBib2FyZCUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzYyNDcwNjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      vegetarian: true,
    },
    {
      name: 'Tostadas de Atún',
      description: 'Atún sellado sobre tostada crujiente con mayo de chipotle',
      price: 'S/ 32',
      image: 'https://images.unsplash.com/photo-1556845752-92f6fe9f596d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNoJTIwZGlzaHxlbnwxfHx8fDE3NjI0NTk2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      spicy: true,
    },
    {
      name: 'Ensalada Caesar',
      description: 'Lechuga romana, crutones, queso parmesano y aderezo Caesar casero',
      price: 'S/ 28',
      image: 'https://images.unsplash.com/photo-1637179439469-fe587a605605?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBib2FyZCUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzYyNDcwNjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      vegetarian: true,
    },
  ],
  principales: [
    {
      name: 'Filete de Res',
      description: 'Corte premium a la parrilla con puré de papa trufado y vegetales asados',
      price: 'S/ 75',
      image: 'https://images.unsplash.com/photo-1693422660544-014dd9f3ef73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjBtZWF0fGVufDF8fHx8MTc2MjM4NTA4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Salmón a la Naranja',
      description: 'Filete de salmón glaseado con salsa de naranja y ajonjolí sobre arroz jazmín',
      price: 'S/ 62',
      image: 'https://images.unsplash.com/photo-1556845752-92f6fe9f596d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNoJTIwZGlzaHxlbnwxfHx8fDE3NjI0NTk2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Pasta Alfredo con Pollo',
      description: 'Fettuccine en salsa de crema con pollo a la plancha y parmesano',
      price: 'S/ 48',
      image: 'https://images.unsplash.com/photo-1662197480393-2a82030b7b83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGFsZnJlZG98ZW58MXx8fHwxNzYyNDIwMDI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Risotto de Hongos',
      description: 'Arroz arborio cremoso con mezcla de hongos silvestres y trufa',
      price: 'S/ 55',
      image: 'https://images.unsplash.com/photo-1662197480393-2a82030b7b83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGFsZnJlZG98ZW58MXx8fHwxNzYyNDIwMDI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      vegetarian: true,
    },
    {
      name: 'Tacos de Pescado',
      description: 'Tres tacos de pescado rebozado con col morada, pico de gallo y salsa de chipotle',
      price: 'S/ 45',
      image: 'https://images.unsplash.com/photo-1556845752-92f6fe9f596d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNoJTIwZGlzaHxlbnwxfHx8fDE3NjI0NTk2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      spicy: true,
    },
  ],
  postres: [
    {
      name: 'Tiramisú',
      description: 'Clásico postre italiano con café, mascarpone y cacao',
      price: 'S/ 26',
      image: 'https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnR8ZW58MXx8fHwxNzYyMzYxNjUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Volcán de Chocolate',
      description: 'Pastel de chocolate caliente con centro fundido, servido con helado de vainilla',
      price: 'S/ 29',
      image: 'https://images.unsplash.com/photo-1673551490812-eaee2e9bf0ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBsYXZhJTIwY2FrZXxlbnwxfHx8fDE3NjI0NDgzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Cheesecake de Frambuesa',
      description: 'Suave cheesecake con coulis de frambuesa fresca',
      price: 'S/ 27',
      image: 'https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnR8ZW58MXx8fHwxNzYyMzYxNjUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Flan Napolitano',
      description: 'Flan casero con caramelo y crema batida',
      price: 'S/ 25',
      image: 'https://images.unsplash.com/photo-1673551490812-eaee2e9bf0ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBsYXZhJTIwY2FrZXxlbnwxfHx8fDE3NjI0NDgzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ],
  bebidas: [
    {
      name: 'Limonada Natural',
      description: 'Limonada fresca con hierbabuena',
      price: 'S/ 12',
      image: 'https://images.unsplash.com/photo-1678862656501-9bd5d0bf6de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMG1hcmdhcml0YXxlbnwxfHx8fDE3NjI0NzA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Margarita de Mango',
      description: 'Tequila, mango fresco, triple sec y limón',
      price: 'S/ 28',
      image: 'https://images.unsplash.com/photo-1678862656501-9bd5d0bf6de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMG1hcmdhcml0YXxlbnwxfHx8fDE3NjI0NzA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Café Americano',
      description: 'Café de grano selecto',
      price: 'S/ 10',
      image: 'https://images.unsplash.com/photo-1678862656501-9bd5d0bf6de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMG1hcmdhcml0YXxlbnwxfHx8fDE3NjI0NzA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Agua de Jamaica',
      description: 'Refrescante agua de flor de jamaica natural',
      price: 'S/ 9',
      image: 'https://images.unsplash.com/photo-1678862656501-9bd5d0bf6de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMG1hcmdhcml0YXxlbnwxfHx8fDE3NjI0NzA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ],
};

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const handleAddToCart = (item: MenuItem) => {
    onAddToCart(item);
    toast.success(`${item.name} agregado al carrito`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg border-slate-200 mb-6">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Nuestro Menú</CardTitle>
          <CardDescription>Explora nuestra selección de platillos y agrega tus favoritos</CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="entradas" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white">
          <TabsTrigger value="entradas">Entradas</TabsTrigger>
          <TabsTrigger value="principales">Principales</TabsTrigger>
          <TabsTrigger value="postres">Postres</TabsTrigger>
          <TabsTrigger value="bebidas">Bebidas</TabsTrigger>
        </TabsList>

        {Object.entries(menuCategories).map(([category, items]) => (
          <TabsContent key={category} value={category} className="space-y-4">
            {items.map((item, index) => (
              <Card key={index} className="shadow-md border-slate-200 hover:shadow-lg transition-shadow overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col sm:flex-row">
                    {/* Image */}
                    <div className="w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <h3 className="text-slate-900">{item.name}</h3>
                              {item.spicy && (
                                <Badge variant="secondary" className="bg-red-100 text-red-700 gap-1">
                                  <Flame className="w-3 h-3" />
                                  Picante
                                </Badge>
                              )}
                              {item.vegetarian && (
                                <Badge variant="secondary" className="bg-green-100 text-green-700 gap-1">
                                  <Leaf className="w-3 h-3" />
                                  Vegetariano
                                </Badge>
                              )}
                            </div>
                            <p className="text-slate-600 mb-3">{item.description}</p>
                          </div>
                          <div className="text-orange-600 shrink-0">{item.price}</div>
                        </div>
                        
                        <Button
                          onClick={() => handleAddToCart(item)}
                          className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          Agregar al Pedido
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
