import { test, expect } from '@playwright/test';
import { CartSelectors } from './selectors/cart.selectors';
import {URL_SHOPPING_CART} from './config/urls'


test('agrega tres productos y abre el carrito', async ({ page }) => {

  const cartSelectors = new CartSelectors(page)

  await page.goto(URL_SHOPPING_CART)

  await cartSelectors.addProduct()

  await page.screenshot({ path: 'screenshots/Elementos_del_carrito_Antes_del_botoncarrito.png' })

  await cartSelectors.openCart()
  
  await expect(cartSelectors.visualizeTitle()).toHaveText('Tu carrito')

});