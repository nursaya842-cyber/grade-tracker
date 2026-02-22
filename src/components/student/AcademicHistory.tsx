import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AcademicHistory({ grades }: any) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Academic History</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Semester</TableHead>
                            <TableHead>Subject</TableHead>
                            <TableHead className="text-right">Grade</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {grades?.map((g: any) => (
                            <TableRow key={g.id}>
                                <TableCell>{g.semester}</TableCell>
                                <TableCell>{g.subject}</TableCell>
                                <TableCell className="text-right">{g.grade}</TableCell>
                            </TableRow>
                        ))}
                        {(!grades || grades.length === 0) && (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">No grades found</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
