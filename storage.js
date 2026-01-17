// localStorage utility functions for pseudo-backend

export const storageKeys = {
  USERS: 'users',
  PRODUCTS: 'products',
  ORDERS: 'orders',
  CHATS: 'chats',
  REPORTS: 'reports',
  CURRENT_USER: 'currentUser'
};

// Initialize hardcoded admins
const initializeAdmins = () => {
  const admins = [
    {
      id: 'admin1',
      role: 'admin',
      name: 'Admin One',
      phone: '9000000001',
      password: 'admin@1',
      address: 'Admin Office'
    },
    {
      id: 'admin2',
      role: 'admin',
      name: 'Admin Two',
      phone: '9000000002',
      password: 'admin@2',
      address: 'Admin Office'
    },
    {
      id: 'admin3',
      role: 'admin',
      name: 'Admin Three',
      phone: '9000000003',
      password: 'admin@3',
      address: 'Admin Office'
    }
  ];
  return admins;
};

// Get data from localStorage
export const getStorageData = (key) => {
  try {
    const data = localStorage.getItem(key);
    if (data) {
      return JSON.parse(data);
    }
    // Initialize with default data
    if (key === storageKeys.USERS) {
      const admins = initializeAdmins();
      setStorageData(key, admins);
      return admins;
    }
    return [];
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return [];
  }
};

// Set data to localStorage
export const setStorageData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error writing ${key}:`, error);
  }
};

// Add new item to storage
export const addToStorage = (key, item) => {
  const data = getStorageData(key);
  data.push(item);
  setStorageData(key, data);
  return item;
};

// Update item in storage
export const updateStorageItem = (key, id, updates) => {
  const data = getStorageData(key);
  const index = data.findIndex(item => item.id === id);
  if (index !== -1) {
    data[index] = { ...data[index], ...updates };
    setStorageData(key, data);
    return data[index];
  }
  return null;
};

// Delete item from storage
export const deleteStorageItem = (key, id) => {
  const data = getStorageData(key);
  const filtered = data.filter(item => item.id !== id);
  setStorageData(key, filtered);
  return true;
};

// Get current user
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(storageKeys.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    return null;
  }
};

// Set current user
export const setCurrentUser = (user) => {
  if (user) {
    localStorage.setItem(storageKeys.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(storageKeys.CURRENT_USER);
  }
};

// Find user by phone
export const findUserByPhone = (phone) => {
  const users = getStorageData(storageKeys.USERS);
  return users.find(user => user.phone === phone);
};

// Get products by farmer
export const getProductsByFarmer = (farmerId) => {
  const products = getStorageData(storageKeys.PRODUCTS);
  return products.filter(product => product.farmerId === farmerId);
};

// Get orders by user
export const getOrdersByUser = (userId, role) => {
  const orders = getStorageData(storageKeys.ORDERS);
  if (role === 'consumer') {
    return orders.filter(order => order.consumerId === userId);
  } else if (role === 'farmer') {
    return orders.filter(order => order.farmerId === userId);
  }
  return orders;
};

// Get chat between two users
export const getChat = (userId1, userId2, orderId) => {
  const chats = getStorageData(storageKeys.CHATS);
  return chats.find(
    chat =>
      ((chat.userId1 === userId1 && chat.userId2 === userId2) ||
        (chat.userId1 === userId2 && chat.userId2 === userId1)) &&
      chat.orderId === orderId
  );
};

// Create or get chat
export const createOrGetChat = (userId1, userId2, orderId) => {
  let chat = getChat(userId1, userId2, orderId);
  if (!chat) {
    chat = {
      id: `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId1,
      userId2,
      orderId,
      messages: [],
      createdAt: new Date().toISOString()
    };
    addToStorage(storageKeys.CHATS, chat);
  }
  return chat;
};

// Add message to chat
export const addMessageToChat = (chatId, message) => {
  const chats = getStorageData(storageKeys.CHATS);
  const chat = chats.find(c => c.id === chatId);
  if (chat) {
    chat.messages.push({
      ...message,
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString()
    });
    setStorageData(storageKeys.CHATS, chats);
    return chat;
  }
  return null;
};
