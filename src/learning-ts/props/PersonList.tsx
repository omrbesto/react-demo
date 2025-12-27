interface PersonListProps {
    names: { first: string, last: string}[];
}

export const PersonList = ({ names }: PersonListProps) => {
    return (
        <div>
            {names.map((name, index) => (
                <p key={index}>{name.first} {name.last}</p>
            ))}
        </div>
    );
}