import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { onboardingAction } from "@/lib/actions";

export function OnboardingForm() {
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Finish your profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2" action={onboardingAction}>
          <div className="space-y-2">
            <Label htmlFor="display_name">Display name</Label>
            <Input id="display_name" name="display_name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" name="username" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select id="role" name="role" defaultValue="learner">
              <option value="learner">Learner</option>
              <option value="teacher">Teacher / Contributor</option>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="city_of_residence">City of residence</Label>
            <Input id="city_of_residence" name="city_of_residence" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="family_origin">Family origin</Label>
            <Input id="family_origin" name="family_origin" />
          </div>
          <div className="flex items-center gap-2 self-end">
            <input id="is_from_aleppo" name="is_from_aleppo" type="checkbox" className="h-4 w-4" />
            <Label htmlFor="is_from_aleppo">I am from Aleppo or my family is from Aleppo</Label>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" name="bio" />
          </div>
          <div className="md:col-span-2">
            <Button type="submit">Save profile</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
