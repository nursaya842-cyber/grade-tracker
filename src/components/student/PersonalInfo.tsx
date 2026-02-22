import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function PersonalInfo({ profile, email, fullName }: any) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-16 w-16">
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${fullName}`} />
                    <AvatarFallback>{fullName?.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-2xl">{fullName}</CardTitle>
                    <p className="text-muted-foreground">{email}</p>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Student ID</p>
                        <p className="font-medium">{profile.student_id}</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Faculty & Course</p>
                        <p className="font-medium">{profile.faculty}, Year {profile.course}</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Group</p>
                        <p className="font-medium">{profile.group_name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">GPA</p>
                        <p className="font-medium">{profile.gpa}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
