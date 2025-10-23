export function getTamilWords(level) {
  const contentByLevel = {
    // Level 1: Short Sentences (Beginner)
    1: [
      { 
        tamil: 'நான் பள்ளிக்கு செல்கிறேன்.', 
        english: 'I am going to school.', 
        pronunciation: 'naan palliku selgiren',
        type: 'sentence',
        expectedDuration: 3 // seconds
      },
      { 
        tamil: 'என் பெயர் ராஜா.', 
        english: 'My name is Raja.', 
        pronunciation: 'en peyar raja',
        type: 'sentence',
        expectedDuration: 2
      },
      { 
        tamil: 'எனக்கு தமிழ் பிடிக்கும்.', 
        english: 'I like Tamil.', 
        pronunciation: 'enakku tamil pidikkum',
        type: 'sentence',
        expectedDuration: 3
      }
    ],
    
    // Level 2: Paragraph - Family Story
    2: [
      {
        tamil: `என் குடும்பத்தில் நான்கு பேர் உள்ளோம். என் அப்பா, அம்மா, தங்கை மற்றும் நான். நாங்கள் கொழும்பில் வசிக்கிறோம். எங்கள் வீடு பெரியது.`,
        english: 'My Family (4 sentences)',
        pronunciation: 'en kudumbathil nangu per ullom...',
        type: 'paragraph',
        expectedDuration: 15,
        wordCount: 20
      }
    ],

    // Level 3: Short News - School Event
    3: [
      {
        tamil: `பள்ளி விளையாட்டு போட்டி
        
நேற்று எங்கள் பள்ளியில் விளையாட்டு போட்டி நடைபெற்றது. நூற்றுக்கும் மேற்பட்ட மாணவர்கள் கலந்து கொண்டனர். ஓட்டம், நீளம் தாண்டுதல், உயரம் தாண்டுதல் ஆகிய போட்டிகள் நடந்தன. பல மாணவர்கள் பரிசுகள் வென்றனர். அனைவரும் மகிழ்ச்சியாக இருந்தனர்.`,
        english: 'School Sports Competition (News Report)',
        pronunciation: 'palli vilaiyattu potti...',
        type: 'news',
        expectedDuration: 25,
        wordCount: 35
      }
    ],

    // Level 4: News Article - Community Event
    4: [
      {
        tamil: `கிராம நூலகம் திறப்பு விழா

இன்று காலை எங்கள் கிராமத்தில் புதிய நூலகம் திறக்கப்பட்டது. மாவட்ட ஆட்சியர் திருமதி சரோஜா அவர்கள் நூலகத்தை திறந்து வைத்தார். இரண்டாயிரம் புத்தகங்கள் உள்ளன. தினமும் காலை ஒன்பது மணி முதல் மாலை ஐந்து மணி வரை நூலகம் திறந்திருக்கும். 

குழந்தைகள் மற்றும் பெரியவர்கள் இலவசமாக புத்தகங்கள் வாசிக்கலாம். கணினி பயன்படுத்தும் வசதியும் உள்ளது. கிராம மக்கள் மிகவும் மகிழ்ச்சியடைந்தனர்.`,
        english: 'Village Library Opening (Detailed News)',
        pronunciation: 'kirama noolagam thirappu vizha...',
        type: 'news',
        expectedDuration: 40,
        wordCount: 60
      }
    ],

    // Level 5: Formal News Report
    5: [
      {
        tamil: `கல்வி முன்னேற்றத்தில் புதிய சாதனை

இலங்கை கல்வி அமைச்சகம் நேற்று வெளியிட்ட அறிக்கையின்படி, கடந்த கல்வியாண்டில் பள்ளிகளில் சேரும் குழந்தைகளின் எண்ணிக்கை 15 சதவீதம் அதிகரித்துள்ளது. குறிப்பாக கிராமப்புற பகுதிகளில் பெண் குழந்தைகளின் பள்ளிச் சேர்க்கை கணிசமாக உயர்ந்துள்ளது.

அரசாங்கம் அறிமுகப்படுத்திய இலவச பாடப்புத்தக திட்டமும், மதிய உணவு வழங்கும் திட்டமும் இதற்கு முக்கிய காரணங்கள் என கல்வி அமைச்சர் தெரிவித்தார். அடுத்த ஆண்டு மேலும் பல நூலகங்கள் மற்றும் கணினி மையங்கள் திறக்கப்படும் என அவர் அறிவித்தார்.`,
        english: 'Education Progress Achievement (Formal Report)',
        pronunciation: 'kalvi munnetrathil puthiya sathanai...',
        type: 'news',
        expectedDuration: 60,
        wordCount: 95
      }
    ],

    // Level 6: Complex News with Statistics
    6: [
      {
        tamil: `தொழில்நுட்ப கல்வியில் புரட்சிகர மாற்றம்

இலங்கை தொழில்நுட்ப கல்வி வாரியம் நேற்று தனது வருடாந்திர மதிப்பீட்டு அறிக்கையை வெளியிட்டது. அதன்படி, நாடு முழுவதும் 250 பள்ளிகளில் செயற்கை நுண்ணறிவு மற்றும் இயந்திர கற்றல் பாடங்கள் அறிமுகப்படுத்தப்பட்டுள்ளன. 

கடந்த ஆண்டுடன் ஒப்பிடுகையில், தொழில்நுட்ப படிப்புகளைத் தேர்ந்தெடுக்கும் மாணவர்கள் எண்ணிக்கை 28 சதவீதம் உயர்ந்துள்ளது. குறிப்பாக வடக்கு மற்றும் கிழக்கு மாகாணங்களில் இந்த அதிகரிப்பு 40 சதவீதத்தை தொட்டுள்ளது.

வாரிய தலைவர் திரு குமார சிங்க அவர்கள் கூறுகையில், 2026 ஆம் ஆண்டுக்குள் அனைத்து பள்ளிகளிலும் நவீன கணினி ஆய்வகங்கள் அமைக்கப்படும் என்று தெரிவித்தார். மேலும், ஆசிரியர்களுக்கான சிறப்பு பயிற்சி திட்டங்கள் தொடங்கப்படும் என்றும் அறிவித்தார்.`,
        english: 'Revolutionary Change in Technical Education (Complex Report)',
        pronunciation: 'thozhilnutpa kalviyil puratchigara maatram...',
        type: 'news',
        expectedDuration: 90,
        wordCount: 130
      }
    ]
  };

  return contentByLevel[level] || contentByLevel[1];
}
