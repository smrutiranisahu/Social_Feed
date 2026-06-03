import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';
import toast from 'react-hot-toast';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const { socket } = useSocket();

  const fetchNotifs = async () => {
    try {
      const { data } = await axios.get('/api/notifications');
      setNotifications(data);
    } catch {}
  };

  useEffect(() => { fetchNotifs(); }, []);

  useEffect(() => {
    if (!socket) return;
    socket.on('notification', (notif) => {
      setNotifications(prev => [notif, ...prev]);
      toast(`🔔 ${notif.message}`, { duration: 4000 });
    });
    return () => socket.off('notification');
  }, [socket]);

  const markAllRead = async () => {
    await axios.put('/api/notifications/read-all');
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  return { notifications, unreadCount, markAllRead };
};
