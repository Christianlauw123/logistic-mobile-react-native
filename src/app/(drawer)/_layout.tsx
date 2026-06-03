import { Drawer } from 'expo-router/drawer';
import { StyleSheet } from 'react-native';

const menuItems = [
  { name: 'index', label: 'Home', title: 'Home' },
  { name: 'user', label: 'User', title: 'User' },
  { name: 'customer', label: 'Pelanggan', title: 'Pelanggan' },
  { name: 'vehicle', label: 'Kendaraan', title: 'Kendaraan' },
  { name: 'bank', label: 'Akun Bank', title: 'Akun Bank' },
  { name: 'trip-price', label: 'Harga Trip', title: 'Harga Trip' },
  { name: 'transaction', label: 'Transaksi', title: 'Transaksi' },
];
export default function RootLayout() {
  return (
    <Drawer 
      screenOptions={{
        drawerType: 'slide'
      }}
    >
      {menuItems.map((item) => (
        <Drawer.Screen
          name={item.name}
          options={{
            drawerLabel: item.label,
            title: item.title,
            headerTitleAlign: 'center',
          }}
        />
      ))}
    </Drawer>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});