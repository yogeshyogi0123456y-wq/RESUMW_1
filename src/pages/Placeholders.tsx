const Placeholder = ({ name }: { name: string }) => (<div>
    <h1 className="text-2xl font-bold mb-4">{name} Page</h1>
    <p className="text-gray-500">Content for {name.toLowerCase()} preparation will be available here soon.</p>
</div>
);

export const Practice = () => <Placeholder name="Practice" />;
export const Assessments = () => <Placeholder name="Assessments" />;
export const Resources = () => <Placeholder name="Resources" />;
export const Profile = () => <Placeholder name="Profile" />;
