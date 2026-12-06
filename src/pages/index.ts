// Why a barrel file: tests import every page object from one place: import { LoginPage } from '../../src/pages'.
export * from './BasePage';
export * from './LoginPage';
export * from './AccountPage';
export * from './ProductListPage';
export * from './ProductDetailPage';
export * from './CheckoutPage';
export * from '../components/HeaderComponent';
