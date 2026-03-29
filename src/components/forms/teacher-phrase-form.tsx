import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { teacherPhraseSubmitAction } from "@/lib/actions";

export function TeacherPhraseForm({ categories }: { categories: Array<{ id: string; name: string }> }) {
  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <CardTitle>Submit a new phrase</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2" action={teacherPhraseSubmitAction}>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="arabic_text">Arabic text</Label>
            <Input id="arabic_text" name="arabic_text" dir="rtl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="transliteration">Transliteration</Label>
            <Input id="transliteration" name="transliteration" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="english_translation">English translation</Label>
            <Input id="english_translation" name="english_translation" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register">Tone / register</Label>
            <Input id="register" name="register" placeholder="casual, family, idiom..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category_ids">Category</Label>
            <select id="category_ids" name="category_ids" className="h-11 w-full rounded-2xl border border-input bg-white px-4">
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="usage_note">Usage note</Label>
            <Textarea id="usage_note" name="usage_note" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="context_note">Context note</Label>
            <Textarea id="context_note" name="context_note" />
          </div>
          <div className="md:col-span-2">
            <Button type="submit">Submit for review</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
