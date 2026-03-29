import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { teacherLessonSubmitAction } from "@/lib/actions";

export function TeacherLessonForm({
  phraseOptions,
}: {
  phraseOptions: Array<{ id: string; label: string }>;
}) {
  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <CardTitle>Draft a lesson</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" action={teacherLessonSubmitAction}>
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select id="difficulty" name="difficulty" defaultValue="beginner">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phrase_ids">Phrase</Label>
            <select id="phrase_ids" name="phrase_ids" className="h-11 w-full rounded-2xl border border-input bg-white px-4">
              {phraseOptions.map((phrase) => (
                <option key={phrase.id} value={phrase.id}>
                  {phrase.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Button type="submit">Submit lesson for review</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
