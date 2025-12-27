interface OscarProps {
    children: React.ReactNode;
}

export const Oscar = ({ children }: OscarProps) => {
    return (
        <div>{children}</div>
    );
}