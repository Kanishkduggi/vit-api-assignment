const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// POST endpoint
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;
    
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input. 'data' must be an array."
      });
    }

    // User information (YOUR ACTUAL VIT DETAILS)
    const full_name = "kanishk_duggi";
    const email = "duggi.kanishk2022@vitstudent.ac.in";
    const roll_number = "22BRS1029";
    const today = new Date();
    const ddmmyyyy = `${String(today.getDate()).padStart(2, '0')}${String(today.getMonth() + 1).padStart(2, '0')}${today.getFullYear()}`;
    
    // Process the data
    const evenNumbers = [];
    const oddNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    const alphaChars = [];

    data.forEach(item => {
      const str = String(item).trim();
      
      // Check if it's a number
      if (!isNaN(str) && str !== '') {
        const num = parseFloat(str);
        sum += num;
        
        if (num % 2 === 0) {
          evenNumbers.push(str);
        } else {
          oddNumbers.push(str);
        }
      } 
      // Check if it's an alphabet
      else if (/^[a-zA-Z]+$/.test(str)) {
        const upperCaseStr = str.toUpperCase();
        alphabets.push(upperCaseStr);
        // Add each character to alphaChars for concatenation
        alphaChars.push(...upperCaseStr.split(''));
      } 
      // Otherwise it's a special character
      else {
        specialCharacters.push(str);
      }
    });

    // Create concatenated string in reverse order with alternating caps
    let concatString = "";
    const reversedAlphaChars = [...alphaChars].reverse();
    for (let i = 0; i < reversedAlphaChars.length; i++) {
      if (i % 2 === 0) {
        concatString += reversedAlphaChars[i].toUpperCase();
      } else {
        concatString += reversedAlphaChars[i].toLowerCase();
      }
    }

    // Response
    res.status(200).json({
      is_success: true,
      user_id: `${full_name}_${ddmmyyyy}`.toLowerCase(),
      email: email,
      roll_number: roll_number,
      even_numbers: evenNumbers,
      odd_numbers: oddNumbers,
      alphabets: alphabets,
      special_characters: specialCharacters,
      sum: sum.toString(),
      concat_string: concatString
    });

  } catch (error) {
    res.status(500).json({ 
      is_success: false, 
      error: 'Internal server error' 
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});