import { Header } from "./Header"
import { Oscar } from "./Oscar"
import { PersonList } from "./PersonList"
import { ProfileCard } from "./ProfileCard"
import { Status } from "./Status"

export const AllProps = () => {

    const Persons = [
        { first: "John", last: "Doe" },
        { first: "Jane", last: "Smith" },
        { first: "Alice", last: "Johnson" }
    ]
    return (
        <div>
            <h2>All Props Components Rendered Here</h2>
            <ProfileCard name="seb" age={22} job="developer" isOnline={true} />
            <ProfileCard name="anna" age={28} job="designer" isOnline={false} />
            <ProfileCard name="mike" job="manager" isOnline={true} />
            <PersonList names={Persons} />
            <Status status="loading" />
            <Header>Welcome to the React Props Demo</Header>
            <Oscar><Header>Oscar go to Leonardo</Header></Oscar>
        </div>
    )
}