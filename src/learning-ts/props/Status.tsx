interface StatusProps {
    status: 'loading' | 'success' | 'error';
}

export const Status = ({ status }: StatusProps) => {
    let message;

    if (status === 'loading') {
        message = 'กำลังโหลด...';
    } else if (status === 'success') {
        message = 'โหลดสำเร็จ!';
    } else if (status === 'error') {
        message = 'เกิดข้อผิดพลาดในการโหลด';
    }
    return <div>{message}</div>;
}