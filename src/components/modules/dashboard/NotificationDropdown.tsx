import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bell,
  CalendarCheck,
  Clock,
  CreditCard,
  MessageCircle,
  Settings,
  Star,
} from "lucide-react";

// fake notifications
const notifications: Notification[] = [
  {
    id: 1,
    title: "New Booking Received",
    message: "John Doe has booked a session with you for January 5, 2027.",
    type: "booking",
    timeStamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    isRead: false,
  },
  {
    id: 2,
    title: "Payment Successful",
    message: "Your payment of $50 has been successfully processed.",
    type: "payment",
    timeStamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    isRead: false,
  },
  {
    id: 3,
    title: "Booking Confirmed",
    message: "Your booking with Sarah Johnson has been confirmed.",
    type: "booking",
    timeStamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1), // 1 day ago
    isRead: true,
  },
  {
    id: 4,
    title: "New Message",
    message: "You have received a new message from Michael Brown.",
    type: "message",
    timeStamp: new Date(Date.now() - 1000 * 60 * 60 * 4), //  4 hours ago
    isRead: false,
  },
  {
    id: 5,
    title: "Session Reminder",
    message: "Reminder: Your scheduled session starts in 30 minutes.",
    type: "reminder",
    timeStamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago

    isRead: true,
  },
  {
    id: 6,
    title: "Booking Cancelled",
    message: "Emily Wilson has cancelled the booking scheduled for January 3.",
    type: "booking",
    timeStamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
    isRead: false,
  },
];

interface Notification {
  id: number;
  title: string;
  message: string;
  type: "booking" | "payment" | "message" | "reminder" | "review" | "system";
  timeStamp: Date;
  isRead: boolean;
}

const getNotificationIcon = (type: Notification["type"]) => {
  switch (type) {
    case "booking":
      return <CalendarCheck className="w-4 h-4 text-blue-600" />;
    case "payment":
      return <CreditCard className="w-4 h-4 text-green-600" />;
    case "message":
      return <MessageCircle className="w-4 h-4 text-purple-600" />;
    case "reminder":
      return <Clock className="w-4 h-4 text-orange-600" />;
    case "review":
      return <Star className="w-4 h-4 text-yellow-600" />;
    case "system":
      return <Settings className="w-4 h-4 text-mist-600-600" />;
    default:
      return <Bell className="w-4 h-4 text-gray-600" />;
  }
};

const NotificationDropdown = () => {
  const unreadNotifications = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="outline" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <Badge
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full p-0 flex items-center justify-center"
            variant={"destructive"}>
            <span className="text-[10px]">
              {unreadNotifications > 9 ? "9+" : unreadNotifications}
            </span>
          </Badge>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications</span>
          {unreadNotifications > 0 && (
            <Badge
              className="ml-2 w-5 h-5 rounded-full p-0 flex items-center justify-center"
              variant={"secondary"}></Badge>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationDropdown;
