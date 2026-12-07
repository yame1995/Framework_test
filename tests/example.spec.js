// import {test} from '@playwright/test';
import {test} from '../fixtures/pageFixture';
import {LoginPage} from '../pages/loginpage';
import {InventoryPage} from '../pages/inventarypage';
import data from '../test-data/data.json';

test('validate login page', async ({page,loginPage,inventoryPage}) =>{
// const loginPage = new LoginPage(page);
await page.goto('https://www.saucedemo.com/');
await loginPage.login(data.validUser.username, 
    data.validUser.password);

 
page.on('dialog', async (Dialog)=> {
    console.log(Dialog.message());
     console.log(Dialog.type());
     if(Dialog.type() === 'alert'){
      Dialog.accept()
    }
    })
    // const inventoryPage = new InventoryPage(page); 
    await inventoryPage.menu();
    await inventoryPage.catalog();
    await inventoryPage.slide();
    await inventoryPage.back();
    await inventoryPage.menu();
    await inventoryPage.logOut();  
  
})

