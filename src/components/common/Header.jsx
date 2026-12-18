function Header({menu, logo}) {
    return (
        <header className="bg-amber-100 p-4 flex items-center justify-between">
            {logo && <h1>{logo}</h1>}
            <h1>This is header section</h1>
            <p>{menu}</p>
        </header>
    )
}

export default Header