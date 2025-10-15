import { useState } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { MapPin, Calendar, Utensils, Home, Clock, Car, Navigation, Download, GripVertical } from 'lucide-react'
import './App.css'

// Sortable Item Component
function SortableLocationItem({ location, index }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: location.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="mb-4">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <Badge className={`${location.color} text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-bold`}>
            {index + 1}
          </Badge>
        </div>
        <div className="flex-1 pb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow relative">
            {/* Drag Handle */}
            <div
              {...attributes}
              {...listeners}
              className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
            >
              <GripVertical className="h-5 w-5" />
            </div>

            <div className="pl-8">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900">{location.name}</h3>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{location.time}</span>
                </div>

                {location.activities.length > 0 && (
                  <div className="flex items-start gap-2 text-gray-700">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <div>
                      {location.activities.map((activity, idx) => (
                        <p key={idx}>{activity}</p>
                      ))}
                    </div>
                  </div>
                )}

                {location.food && (
                  <div className="flex items-start gap-2 text-gray-700">
                    <Utensils className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <p>{location.food}</p>
                  </div>
                )}

                {location.accommodation && (
                  <div className="flex items-start gap-2 text-gray-700">
                    <Home className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <p>{location.accommodation}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {location.distance && (
            <div className="flex items-center justify-center gap-4 mt-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Car className="h-4 w-4" />
                <span>{location.distance}</span>
              </div>
              <span>→</span>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{location.duration}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function App() {
  const [activeDay, setActiveDay] = useState('day1')

  const initialItinerary = {
    day1: {
      date: '13/11/2025',
      title: 'Hà Nội → Hà Giang → Đồng Văn',
      locations: [
        {
          id: 'd1-1',
          name: 'Hà Nội',
          time: '05:00',
          activities: ['Xuất phát đi Hà Giang'],
          food: 'Ăn sáng nhẹ trên đường',
          accommodation: '',
          distance: '219.1 km',
          duration: '~329 phút',
          color: 'bg-blue-500'
        },
        {
          id: 'd1-2',
          name: 'TP. Hà Giang',
          time: '12:00',
          activities: ['Check-in cột mốc KM0'],
          food: 'Ăn trưa tại nhà hàng địa phương (Phở Giang, Thàng Công)',
          accommodation: 'Nghỉ ngơi nhẹ',
          distance: '28.8 km',
          duration: '~43 phút',
          color: 'bg-orange-500'
        },
        {
          id: 'd1-3',
          name: 'Quản Bạ - Cổng Trời',
          time: '13:30-18:30',
          activities: ['Đi đường Hạnh Phúc: Cổng Trời, Núi Đôi Cô Tiên'],
          food: '',
          accommodation: '',
          distance: '25.3 km',
          duration: '~38 phút',
          color: 'bg-green-500'
        },
        {
          id: 'd1-4',
          name: 'Yên Minh',
          time: '13:30-18:30',
          activities: ['Rừng thông cực chill'],
          food: '',
          accommodation: '',
          distance: '26.4 km',
          duration: '~40 phút',
          color: 'bg-yellow-500'
        },
        {
          id: 'd1-5',
          name: 'Lô Lô Chải',
          time: '19:00',
          activities: ['Nhận phòng Homestay Lô Lô Time', 'Dạo Phố cổ Đồng Văn'],
          food: 'Ăn tối tại Lô Lô Chải/Đồng Văn',
          accommodation: 'Homestay Lô Lô Time',
          distance: '',
          duration: '',
          color: 'bg-purple-500'
        }
      ],
      totalDistance: '299.6 km',
      totalDuration: '~8 giờ 30 phút',
      totalStops: 5
    },
    day2: {
      date: '14/11/2025',
      title: 'Khám phá Lô Lô Chải & Đồng Văn',
      locations: [
        {
          id: 'd2-1',
          name: 'Lô Lô Chải',
          time: 'Sáng',
          activities: ['Khám phá văn hóa Lô Lô Chải'],
          food: 'Ăn sáng tại homestay',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-blue-500'
        },
        {
          id: 'd2-2',
          name: 'Đồng Văn',
          time: 'Trưa',
          activities: ['Ăn trưa tại Đồng Văn'],
          food: 'Lẩu gà đen, thắng cố, mèn mén',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-orange-500'
        },
        {
          id: 'd2-3',
          name: 'Dinh Vua Mèo',
          time: 'Chiều',
          activities: ['Tham quan Dinh Vua Mèo', 'Phim trường "Chuyện của Pao"'],
          food: '',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-green-500'
        },
        {
          id: 'd2-4',
          name: 'Đồng Văn',
          time: 'Tối',
          activities: ['Nghỉ đêm tại Đồng Văn'],
          food: 'Ăn tối tại Đồng Văn',
          accommodation: 'Ma Pi Leng Hotel hoặc Ma Pi Leng Panorama Hotel',
          distance: '',
          duration: '',
          color: 'bg-purple-500'
        }
      ],
      totalDistance: '~50 km',
      totalDuration: '~3 giờ',
      totalStops: 4
    },
    day3: {
      date: '15/11/2025',
      title: 'Đèo Mã Pí Lèng & Khám phá',
      locations: [
        {
          id: 'd3-1',
          name: 'Đèo Mã Pí Lèng',
          time: 'Sáng',
          activities: ['Đi đèo Mã Pí Lèng', 'Chụp ảnh với cờ', 'Coffee Thẩm Mã'],
          food: 'Ăn sáng tại Đồng Văn hoặc trên đường đi',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-blue-500'
        },
        {
          id: 'd3-2',
          name: 'Mèo Vạc',
          time: 'Trưa',
          activities: ['Ăn trưa tại Mèo Vạc'],
          food: 'Các món ăn địa phương',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-orange-500'
        },
        {
          id: 'd3-3',
          name: 'Về Hà Giang',
          time: 'Chiều',
          activities: ['Di chuyển về Hà Giang'],
          food: '',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-green-500'
        }
      ],
      totalDistance: '~120 km',
      totalDuration: '~4 giờ',
      totalStops: 3
    },
    day4: {
      date: '16/11/2025',
      title: 'Hà Giang → Hà Nội → Đà Nẵng',
      locations: [
        {
          id: 'd4-1',
          name: 'Hà Giang',
          time: 'Sáng',
          activities: ['Tự do mua sắm quà lưu niệm'],
          food: 'Bún chả, phở hoặc bánh cuốn',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-blue-500'
        },
        {
          id: 'd4-2',
          name: 'Hà Giang',
          time: 'Trưa',
          activities: ['Ăn trưa tại Hà Giang'],
          food: 'Món ăn địa phương',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-orange-500'
        },
        {
          id: 'd4-3',
          name: 'Hà Nội',
          time: 'Chiều',
          activities: ['Di chuyển từ Hà Giang về Hà Nội'],
          food: '',
          accommodation: '',
          distance: '219.1 km',
          duration: '~329 phút',
          color: 'bg-green-500'
        },
        {
          id: 'd4-4',
          name: 'Đà Nẵng',
          time: 'Tối',
          activities: ['Lên máy bay về Đà Nẵng'],
          food: '',
          accommodation: '',
          distance: '',
          duration: '',
          color: 'bg-purple-500'
        }
      ],
      totalDistance: '~219 km',
      totalDuration: '~6 giờ',
      totalStops: 4
    }
  }

  const [itinerary, setItinerary] = useState(initialItinerary)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (active.id !== over.id) {
      setItinerary((prev) => {
        const dayData = prev[activeDay]
        const oldIndex = dayData.locations.findIndex((loc) => loc.id === active.id)
        const newIndex = dayData.locations.findIndex((loc) => loc.id === over.id)

        return {
          ...prev,
          [activeDay]: {
            ...dayData,
            locations: arrayMove(dayData.locations, oldIndex, newIndex),
          },
        }
      })
    }
  }

  const downloadExcel = () => {
    window.open('/Ha_Giang_Travel_Plan.xlsx', '_blank')
  }

  const resetData = () => {
    setItinerary(initialItinerary)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6 px-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">Lịch trình Hà Giang 2025</h1>
          <p className="text-center text-gray-600 mb-4">13-16/11/2025 • Hành trình khám phá vùng đất địa đầu Tổ quốc</p>
          <div className="flex justify-center gap-4">
            <Button 
              onClick={resetData}
              variant="outline"
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Khôi phục dữ liệu ban đầu
            </Button>
            <Button 
              onClick={downloadExcel}
              variant="default"
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Tải Excel Plan
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeDay} onValueChange={setActiveDay} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-white">
            <TabsTrigger value="day1" className="data-[state=active]:bg-blue-900 data-[state=active]:text-white">
              Ngày 1 (13/11/2025)
            </TabsTrigger>
            <TabsTrigger value="day2" className="data-[state=active]:bg-blue-900 data-[state=active]:text-white">
              Ngày 2 (14/11/2025)
            </TabsTrigger>
            <TabsTrigger value="day3" className="data-[state=active]:bg-blue-900 data-[state=active]:text-white">
              Ngày 3 (15/11/2025)
            </TabsTrigger>
            <TabsTrigger value="day4" className="data-[state=active]:bg-blue-900 data-[state=active]:text-white">
              Ngày 4 (16/11/2025)
            </TabsTrigger>
          </TabsList>

          {Object.entries(itinerary).map(([day, dayData]) => (
            <TabsContent key={day} value={day}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Map Section - Left Column */}
                <div className="lg:sticky lg:top-32 h-fit">
                  <Card className="border-gray-200">
                    <CardHeader className="bg-white">
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <MapPin className="h-5 w-5" />
                        Bản đồ hành trình
                      </CardTitle>
                      <CardDescription>
                        Xem vị trí các điểm đến trong chuyến đi
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="aspect-square w-full">
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d927527.0633722544!2d104.44444444444444!3d23.083333333333332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x36cd11e8c352ce87%3A0x5b0e0e7c3c3c3c3c!2zSMOgIEdpYW5nLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1699999999999!5m2!1svi!2s"
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Hà Giang Travel Map"
                        ></iframe>
                      </div>
                      <div className="p-4 border-t">
                        <Button className="w-full bg-green-600 hover:bg-green-700">
                          <Navigation className="mr-2 h-4 w-4" />
                          Hiện tuyến đường
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Itinerary Section - Right Column */}
                <div className="space-y-6">
                  <Card className="border-gray-200">
                    <CardHeader className="bg-white">
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <Calendar className="h-5 w-5" />
                        Ngày {day.replace('day', '')} - {dayData.date}
                      </CardTitle>
                      <CardDescription>
                        Chi tiết lịch trình trong ngày (Kéo thả để sắp xếp lại)
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                      >
                        <SortableContext
                          items={dayData.locations.map(loc => loc.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          {dayData.locations.map((location, index) => (
                            <SortableLocationItem
                              key={location.id}
                              location={location}
                              index={index}
                            />
                          ))}
                        </SortableContext>
                      </DndContext>
                    </CardContent>
                  </Card>

                  {/* Summary Card */}
                  <Card className="border-gray-200 bg-blue-50">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Car className="h-5 w-5" />
                        Tổng quan hành trình
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tổng quãng đường:</span>
                        <span className="font-bold text-blue-900">{dayData.totalDistance}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Thời gian di chuyển ước tính:</span>
                        <span className="font-bold text-blue-900">{dayData.totalDuration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Số điểm dừng:</span>
                        <span className="font-bold text-blue-900">{dayData.totalStops} điểm</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}

export default App

