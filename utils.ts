export function cn(...cls: (string|undefined|false|null)[]){ return cls.filter(Boolean).join(' ') }
export const DAYS10 = 1000*60*60*24*10
export function arabicNumberToWords(n:number){
  const units=['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة']
  const tens=['','عشرة','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون']
  if(n<10) return units[n];
  if(n<20){ const m=n-10; return m===0?'عشرة': (m===1?'أحد عشر': m===2?'اثنا عشر': units[m]+' عشر') }
  if(n<100){ const u=n%10, t=Math.floor(n/10); return u? units[u]+' و'+tens[t]: tens[t] }
  if(n<1000){ const r=n%100, h=Math.floor(n/100); const hundreds=['','مئة','مئتان','ثلاثمئة','أربعمئة','خمسمئة','ستمئة','سبعمئة','ثمانمئة','تسعمئة']; return r? hundreds[h]+' و'+arabicNumberToWords(r): hundreds[h] }
  return String(n) // تبسيط للأعداد الكبيرة
}
export function englishNumberToWords(n:number){
  const a=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen']
  const b=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety']
  if(n<20) return a[n];
  if(n<100){ const u=n%10, t=Math.floor(n/10); return u? b[t]+"-"+a[u]: b[t] }
  if(n<1000){ const r=n%100, h=Math.floor(n/100); return r? a[h]+" hundred and "+englishNumberToWords(r): a[h]+" hundred" }
  return String(n)
}
