import test, { expect } from "@playwright/test";

test('learning assertion',async ({page}) => {
 // navigating
     await page.goto('https://leafground.com/input.xhtml')
     // validate disabled text box
       const  text = page.getByPlaceholder('Disabled') 
       await expect(text).toBeDisabled()
       console.log(" the text box is cheked");

      
       
// Validate enabled textbox
    const text1 = page.getByPlaceholder('Babu Manickam')
    await expect(text1).toBeEditable()
    console.log("the text1 is Editable");

// soft assertion
       const  textbox = page.getByPlaceholder('Disabled') 
       await expect.soft(textbox).toBeDisabled()
       console.log(" the text box is cheked");

    

      
       
})