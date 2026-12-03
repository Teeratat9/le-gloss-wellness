import type { FacebookPost } from './facebook';
import { asset } from './config';

// Snapshot of the Le Gloss page posts visible publicly on 2026-12-03.
// Used until FACEBOOK_PAGE_ID / FACEBOOK_PAGE_ACCESS_TOKEN are configured;
// once the live feed works it replaces this list automatically.
// Images live in public/latest/ because Facebook image URLs expire.

export const MANUAL_POSTS: FacebookPost[] = [
  {
    id: "manual-2026-12-03",
    created_time: "2026-12-03T12:35:00+07:00",
    full_picture: asset("/latest/2026-12-03.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid0hkKCTHaNync18j9eXENbFikUCPFf9cLhabcBnD6FhCEWuYdWNQns4AcHuHtmNg7al&id=61590993287947",
    message: "หุ่นสวย ไม่ต้องรอนาน ดูแลรูปร่างได้ง่ายขึ้น!\nเปิดตัว GLOSS SLIM PERFECT โปรแกรมดูแลรูปร่าง ใช้เวลาเพียง 30 นาที\nช่วยดูแลระบบเผาผลาญ\nดูแลสัดส่วนและรูปร่าง\nอยู่ภายใต้การดูแลของแพทย์\nพิเศษเพียง 999.- รับ 1 แถม 1\n*จำกัด 1 คน/1 สิทธิ์ เป็นไปตามเงื่อนไขที่คลินิกกำหนด\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-29",
    created_time: "2026-11-29T13:45:00+07:00",
    full_picture: asset("/latest/2026-11-29.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid0fksxq4pbh4o14JfHJbQtbs9NvGRAd8d5NSdGn4RdnQ9iDgrCTgBEXjXND886gqQql&id=61590993287947",
    message: "#เกร็ดความรู้skinbooster\nSkin Booster เหมือนกัน\nแต่ทำไมผลลัพธ์ถึงแตกต่างกัน?\nเพราะผิวแต่ละคนมีปัญหาและความต้องการไม่เหมือนกัน แล้วแบบไหนเหมาะกับผิวของคุณ?\nคำตอบไม่ได้อยู่ที่โปรแกรมไหนกำลังฮิต แต่อยู่ที่การเลือกให้เหมาะกับสภาพผิวและปัญหาของแต่ละบุคคล\nให้แพทย์ช่วยประเมินก่อนเลือกโปรแกรม\nเพื่อวางแผนการดูแลผิวได้อย่างเหมาะสม\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-27",
    created_time: "2026-11-27T14:45:00+07:00",
    full_picture: asset("/latest/2026-11-27.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid0P3kPpbJZLgPx4QFA93DinEqtx7y2MkcHcSpJpsPMzbSnxzRAnfQpFXNFSp2jR6Aol&id=61590993287947",
    message: "#เกร็ดความรู้wellness\nขาเรียบเนียนมั่นใจอีกครั้ง บอกลาปัญหาเส้นเลือดขอดที่กวนใจคุณ!\nที่ Le Gloss Wellness Clinic เรามีโปรแกรมรักษาเส้นเลือดขอดที่ได้มาตรฐาน ดูแลทุกเคสโดยทีมแพทย์และประเมินรายบุคคลอย่างใกล้ชิด\nใช้เวลาเพียง 30–60 นาที ไม่ต้องพักฟื้นนาน ใช้ชีวิตต่อได้ทันที!\nทำไมต้องรีบรักษา?\nเพราะปล่อยไว้นานอาจลุกลามและรักษายากขึ้น เริ่มต้นดูแลตั้งแต่ระยะแรกเพื่อผลลัพธ์ที่ดีที่สุด\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-24",
    created_time: "2026-11-24T15:26:00+07:00",
    full_picture: asset("/latest/2026-11-24.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02Bz2ezVagosGmb3HCMaP5fAuPGqK8t47hoFNW9bKY8Nx52mTgQNbF838f8hZ77f59l&id=61590993287947",
    message: "#เกร็ดความรู้wellness\nเมื่อร่างกายส่งสัญญาณว่าเหนื่อยล้าและผิวขาดความสดใส การฟื้นฟูจากภายในคือคำตอบที่ช่วยให้คุณกลับมาสมดุลได้อีกครั้ง\nLe Gloss Wellness Clinic ขอแนะนำ IV Programs 6 สูตร ที่คัดสรรมาเพื่อตอบโจทย์การดูแลสุขภาพและผิวพรรณอย่างตรงจุด:\n• 01 | IV REVIVE GLOSS: สำหรับผู้ที่พักผ่อนน้อย เหนื่อยล้า และต้องการเติมความสดชื่นให้ร่างกาย\n• 02 |IV BRIGHTENING GLOSS: สำหรับผู้ที่มีผิวหมองคล้ำ ไม่สดใส ขาดความชุ่มชื้น และต้องการให้ผิวดูโกลว์สุขภาพดี\n• 03 | IV LIVER DETOX REVIVE: สำหรับผู้ที่ใช้ชีวิตหนัก พักผ่อนน้อย และต้องการดูแลร่างกายจากภายใน\n• 04 | IV RENERGY GLOSS: สำหรับผู้ที่เหนื่อยง่าย ไม่มีพลัง ทำงานหนัก และต้องการความสดชื่นระหว่างวัน\n• 05 |IV SLIM PERFECT GLOSS: สำหรับผู้ที่กำลังดูแลรูปร่าง ออกกำลังกาย และควบคุมอาหาร\n• 06 | IV COCKTAIL DETOX GLOSS: สำหรับผู้ที่ต้องการดูแลเซลล์ และเติมความสดชื่นให้ร่างกายจากภายใน\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-23",
    created_time: "2026-11-23T17:40:00+07:00",
    full_picture: asset("/latest/2026-11-23.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid0tbUUE6F79yL81wjbVXpAAts4KQxtpoVnkEirJ4P7GkYWBXaNWg4ZbPxK7VgN9iL9l&id=61590993287947",
    message: "#เกร็ดความรู้skinbooster\nหน้าดูโทรม ผิวไม่เด้งเหมือนเดิม\nอย่าปล่อยไว้นานนะคะ!\nให้คุณหมอช่วยประเมินสภาพผิวอย่างตรงจุด\nที่ Le Gloss Wellness Clinic พร้อมช่วยดูแลตั้งแต่การเติมความชุ่มชื้น คืนความยืดหยุ่น เสริมเกราะป้องกันผิว ไปจนถึงการช่วยลดเลือนริ้วรอย ให้ผิวกลับมาดูอ่อนเยาว์ขึ้นอีกครั้ง\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-23-2",
    created_time: "2026-11-23T15:11:00+07:00",
    full_picture: asset("/latest/2026-11-23-2.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid064g2vXbRT1UbUH5BsyuV4hocCRM76ktUsyzr3ydfBHUiocUBaC2cQDFwoSU45NJkl&id=61590993287947",
    message: "#รีวิวจากลูกค้าจริง\nเปลี่ยนหุ่นพังให้เป็นหุ่นปังได้จริง\nจากวันนั้นถึงวันนี้ ความเปลี่ยนแปลงที่ชัดเจนที่สุดคือความมั่นใจที่เพิ่มขึ้น! ด้วยโปรแกรม Gloss Slim Perfect จาก Le Gloss Wellness Clinic\nตัวช่วยดีๆ ที่ช่วยดูแลรูปร่างแบบตรงจุด:\nเสริมการเผาผลาญไขมันในร่างกาย\nปรับบาลานซ์ร่างกายให้เฟิร์มกระชับ\nดูแลปลอดภัยโดยทีมแพทย์\nอยากเปลี่ยนตัวเองต้อนรับหุ่นใหม่แบบนี้ ทักมาปรึกษาเราได้เลยนะคะ!\nทักแชทเพื่อปรึกษาปัญหาผิวและจองคิว",
  },
  {
    id: "manual-2026-11-21",
    created_time: "2026-11-21T06:13:00+07:00",
    full_picture: asset("/latest/2026-11-21.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02m2Ld4hv4ujSNUmmZKZqwoGSPrS7Z35jxPjkcnjC4oMNJ1tUKNLVJgGTf1dE5A1NYl&id=61590993287947",
    message: "#เกร็ดความรู้skinbooster\nเปลี่ยนผิวแห้งกร้าน ขาดน้ำ ให้กลับมาดูสุขภาพดีขึ้นได้จริง\nรีวิวความประทับใจจากลูกค้าจริงที่ดูแลผิวด้วย Program PN ที่ Le Gloss Wellness\nก่อนทำแอบกังวลทั้งเรื่องผิวขาดน้ำ รูขุมขนเห็นชัด ผิวไม่เรียบเนียน และริ้วรอยเล็ก ๆ พอดูแลต่อเนื่องผิวค่อย ๆ ดูอิ่มฟูและสมดุลขึ้นชัดเจน\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-17",
    created_time: "2026-11-17T11:53:00+07:00",
    full_picture: asset("/latest/2026-11-17.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02tEPtSX3Li5oWTWsdzuKndtX2m7tSfr9jWE2orVj8PZ59UMD6aBtBUqTcWC7Fi1Egl&id=61590993287947",
    message: "#เกร็ดความรู้wellness\nอยากเอว S แต่พุงดื้อไม่ยอมลงสักที?\nปัญหาโลกแตกของสาวๆ จะหมดไป!\nมาที่ Le Gloss Wellness Clinic เรามีตัวช่วยกู้หุ่นสวยให้คุณได้ง่ายๆ ด้วยโปรแกรม “วิตามินช่วยผอม” นวัตกรรมช่วยลดพุง กระชับเอว ให้หุ่นกลับมาดูมีทรวดทรง เพรียวสวยได้ในเวลาเพียง 30 นาทีเท่านั้น!\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-12",
    created_time: "2026-11-12T17:01:00+07:00",
    full_picture: asset("/latest/2026-11-12.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02hCXtb63oPgKTatabP9KQg6YaTWDq7JciraJzzQsMQgCVvGSGZ95Mpx3h8CcvNvcNl&id=61590993287947",
    message: "#เกร็ดความรู้wellness\nอยากหุ่นเพรียว เอวเอส\nแบบไม่ต้องเหนื่อยออกกำลังกายหนักๆ ต้องลอง!\nรีวิวจากผู้ใช้บริการจริงที่ Le Gloss Wellness Clinic  กับโปรแกรม Gloss Slim Perfect IV Drip ตัวช่วยกู้หุ่นพังให้ปังได้ง่ายๆ\nเพราะหุ่นสวยสร้างได้\nเริ่มต้นง่ายๆ แค่เข้ามาปรึกษาเรา\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-07",
    created_time: "2026-11-07T09:26:00+07:00",
    full_picture: asset("/latest/2026-11-07.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid0nbCj2YkikJU3CjN8XCWGfktBwzhXufaCDH2E83ibgstJXcY66iEqarbfWovCBKncl&id=61590993287947",
    message: "#เกร็ดความรู้wellness\nขาเรียบเนียนมั่นใจอีกครั้ง\nบอกลาปัญหาเส้นเลือดขอดที่กวนใจคุณ!\nที่ Le Gloss Wellness Clinic เรามีโปรแกรมรักษาเส้นเลือดขอดที่ได้มาตรฐาน ดูแลทุกเคสโดยทีมแพทย์และประเมินรายบุคคลอย่างใกล้ชิด\nใช้เวลาเพียง 30–60 นาที ไม่ต้องพักฟื้นนาน ใช้ชีวิตต่อได้ทันที!\nทำไมต้องรีบรักษา?\nเพราะปล่อยไว้นานอาจลุกลามและรักษายากขึ้น เริ่มต้นดูแลตั้งแต่ระยะแรกเพื่อผลลัพธ์ที่ดีที่สุด\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
  {
    id: "manual-2026-11-02",
    created_time: "2026-11-02T18:44:00+07:00",
    full_picture: asset("/latest/2026-11-02.jpg"),
    permalink_url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02RCgeHDpZxtxq9v6fhuFxoa3L9ePxJ9FRuiDtsFsYPquNiogHpLd6bGgoMMcvKKexl&id=61590993287947",
    message: "#เกร็ดความรู้wellness\nขาเรียบเนียนมั่นใจ ใส่ชุดไหนก็สวย!\nปัญหาขัดใจอย่าง “เส้นเลือดขอด” หรืออาการปวดขา ปวดหน่วงระหว่างวัน ปล่อยไว้อาจลุกลามได้นะ\nที่ Le Gloss Wellness Clinic เราดูแลคุณด้วยโปรแกรมรักษาเส้นเลือดขอดที่ได้มาตรฐาน เริ่มต้นง่าย ๆ เพียงทักมาปรึกษาแพทย์เพื่อประเมินปัญหาก่อนรับบริการได้เลยค่ะ\n*ผลลัพธ์อาจขึ้นอยู่กับแต่ละบุคคล",
  },
];
