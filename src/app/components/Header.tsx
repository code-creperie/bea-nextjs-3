type HeaderProps = {
    subtitle: string;
};

export default function Header({ subtitle }: HeaderProps) {
    return (
        <header className="bg-green-700 text-white py-5 text-center">
            {/* Display the dynamic subtitle received via props */}
            <h2 className="font-bold text-2xl">{subtitle}</h2>
        </header>
    );
}