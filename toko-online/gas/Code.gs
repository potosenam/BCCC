// Code.gs - Google Apps Script
function doGet(e) {
  const action = e.parameter.action;
  let result;

  switch (action) {
    case 'getProducts':
      result = getProducts();
      break;
    case 'getCategories':
      result = getCategories();
      break;
    case 'getOrders':
      result = getOrders();
      break;
    case 'getCustomers':
      result = getCustomers();
      break;
    case 'getStats':
      result = getStats();
      break;
    default:
      result = { error: 'Invalid action' };
  }

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const action = e.parameter.action;
  let result;

  switch (action) {
    case 'placeOrder':
      result = placeOrder(JSON.parse(e.postData.contents));
      break;
    case 'addProduct':
      result = addProduct(JSON.parse(e.postData.contents));
      break;
    case 'updateProduct':
      result = updateProduct(JSON.parse(e.postData.contents));
      break;
    case 'deleteProduct':
      result = deleteProduct(e.parameter.id);
      break;
    case 'addCategory':
      result = addCategory(JSON.parse(e.postData.contents));
      break;
    case 'updateCategory':
      result = updateCategory(JSON.parse(e.postData.contents));
      break;
    case 'deleteCategory':
      result = deleteCategory(e.parameter.id);
      break;
    case 'updateOrderStatus':
      result = updateOrderStatus(e.parameter.id, e.parameter.status);
      break;
    default:
      result = { error: 'Invalid action' };
  }

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function getProducts() {
  const sheet = getSheet('Products');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const products = data.slice(1).map(row => {
    const product = {};
    headers.forEach((header, i) => {
      product[header.toLowerCase()] = row[i];
    });
    return product;
  });
  return products;
}

function getCategories() {
  const sheet = getSheet('Categories');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const categories = data.slice(1).map(row => {
    const category = {};
    headers.forEach((header, i) => {
      category[header.toLowerCase()] = row[i];
    });
    return category;
  });
  return categories;
}

function getOrders() {
  const sheet = getSheet('Orders');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const orders = data.slice(1).map(row => {
    const order = {};
    headers.forEach((header, i) => {
      order[header.toLowerCase()] = row[i];
    });
    return order;
  });
  return orders;
}

function getCustomers() {
  const sheet = getSheet('Customers');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const customers = data.slice(1).map(row => {
    const customer = {};
    headers.forEach((header, i) => {
      customer[header.toLowerCase()] = row[i];
    });
    return customer;
  });
  return customers;
}

function getStats() {
  const products = getProducts();
  const orders = getOrders();
  const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0);
  return {
    totalProducts: products.length,
    totalOrders: orders.length,
    totalRevenue: totalRevenue.toFixed(2)
  };
}

function placeOrder(data) {
  const { customer, items } = data;
  
  // Add customer
  const customerSheet = getSheet('Customers');
  const customerId = customerSheet.getLastRow();
  customerSheet.appendRow([customerId, customer.name, customer.email, customer.phone, customer.address, new Date()]);
  
  // Add order
  const orderSheet = getSheet('Orders');
  const orderId = orderSheet.getLastRow();
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  orderSheet.appendRow([orderId, customerId, new Date(), 'Pending', total]);
  
  // Add order items
  const orderItemsSheet = getSheet('OrderItems');
  items.forEach(item => {
    orderItemsSheet.appendRow([orderId, item.id, item.quantity, item.price]);
    // Update stock
    updateStock(item.id, -item.quantity);
  });
  
  return { success: true, orderId };
}

function updateStock(productId, quantity) {
  const sheet = getSheet('Products');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == productId) {
      const currentStock = parseInt(data[i][4]);
      sheet.getRange(i + 1, 5).setValue(currentStock + quantity);
      break;
    }
  }
}

function addProduct(data) {
  const sheet = getSheet('Products');
  const id = sheet.getLastRow();
  sheet.appendRow([id, data.name, data.description, data.price, data.stock, data.category, data.imageUrl, new Date(), new Date()]);
  return { success: true };
}

function updateProduct(data) {
  const sheet = getSheet('Products');
  const dataRange = sheet.getDataRange().getValues();
  for (let i = 1; i < dataRange.length; i++) {
    if (dataRange[i][0] == data.id) {
      sheet.getRange(i + 1, 2).setValue(data.name);
      sheet.getRange(i + 1, 3).setValue(data.description);
      sheet.getRange(i + 1, 4).setValue(data.price);
      sheet.getRange(i + 1, 5).setValue(data.stock);
      sheet.getRange(i + 1, 6).setValue(data.category);
      sheet.getRange(i + 1, 7).setValue(data.imageUrl);
      sheet.getRange(i + 1, 9).setValue(new Date());
      break;
    }
  }
  return { success: true };
}

function deleteProduct(id) {
  const sheet = getSheet('Products');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.deleteRow(i + 1);
      break;
    }
  }
  return { success: true };
}

function addCategory(data) {
  const sheet = getSheet('Categories');
  const id = sheet.getLastRow();
  sheet.appendRow([id, data.name, data.description]);
  return { success: true };
}

function updateCategory(data) {
  const sheet = getSheet('Categories');
  const dataRange = sheet.getDataRange().getValues();
  for (let i = 1; i < dataRange.length; i++) {
    if (dataRange[i][0] == data.id) {
      sheet.getRange(i + 1, 2).setValue(data.name);
      sheet.getRange(i + 1, 3).setValue(data.description);
      break;
    }
  }
  return { success: true };
}

function deleteCategory(id) {
  const sheet = getSheet('Categories');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.deleteRow(i + 1);
      break;
    }
  }
  return { success: true };
}

function updateOrderStatus(id, status) {
  const sheet = getSheet('Orders');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.getRange(i + 1, 4).setValue(status);
      break;
    }
  }
  return { success: true };
}