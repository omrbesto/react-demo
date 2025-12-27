interface ProfileCardProps {
    name: string;
    age?: number;
    job: string;
    isOnline: boolean;
}

export const ProfileCard = ({ name, age, job, isOnline }: ProfileCardProps) => {
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      borderRadius: '10px', 
      padding: '20px', 
      margin: '10px',
      background: isOnline ? '#e6fffa' : '#fff' // ถ้า Online พื้นหลังเขียวอ่อน
    }}>
      <h2>ชื่อ: {name} {isOnline ? '🟢' : '⚫'}</h2>
      <p>อาชีพ: {job}</p>
      <p>อายุ: {age} ปี</p>
    </div>
  );
};