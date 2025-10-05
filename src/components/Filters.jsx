import CheckIcon from '@mui/icons-material/Check';
import Box from '@mui/joy/Box';
import Chip from '@mui/joy/Chip';
import Radio from '@mui/joy/Radio';
import RadioGroup from '@mui/joy/RadioGroup';
import Typography from '@mui/joy/Typography';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import Avatar from '@mui/joy/Avatar';
import * as React from 'react';

export default function Filters() {
    const [selected, setSelected] = React.useState('Today');

    return (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
                <RadioGroup
                    name="best-movie"
                    aria-labelledby="best-movie"
                    orientation="horizontal"
                    sx={{ flexWrap: 'wrap', gap: 1 }}
                >
                    {[
                        'Today',
                        'This week',
                        'This month',
                        'This year',
                        'Custom',
                    ].map((name) => {
                        const checked = selected === name;
                        return (
                            <Chip
                                key={name}
                                variant="plain"
                                color={checked ? 'primary' : 'neutral'}
                                startDecorator={
                                    checked && <CheckIcon sx={{ zIndex: 1, pointerEvents: 'none' }} />
                                }
                            >
                                <Radio
                                    variant="outlined"
                                    color={checked ? 'primary' : 'neutral'}
                                    disableIcon
                                    overlay
                                    label={name}
                                    value={name}
                                    checked={checked}
                                    onChange={(event) => {
                                        if (event.target.checked) {
                                            setSelected(name);
                                        }
                                    }}
                                />
                            </Chip>
                        );
                    })}
                </RadioGroup>
                {selected === 'Custom' && <div style={{ display: 'flex', alignItems: 'center', marginTop: '.8rem' }}>
                    <Select style={{ marginRight: '.4rem' }} defaultValue="2025" variant="soft">
                        <Option value="2024">2024</Option>
                        <Option value="2025">2025</Option>
                        <Option value="Expense">2026</Option>
                    </Select>
                    <Select defaultValue="January" variant="soft">
                        <Option value="January">January</Option>
                        <Option value="February">February</Option>
                        <Option value="March">March</Option>
                        <Option value="April">April</Option>
                        <Option value="May">May</Option>
                        <Option value="June">June</Option>
                        <Option value="July">July</Option>
                        <Option value="August">August</Option>
                        <Option value="September">September</Option>
                        <Option value="October">October</Option>
                        <Option value="October">November</Option>
                        <Option value="December">December</Option>
                    </Select>
                </div>}
            </div>
            <div>
                <Avatar />
            </div>
        </Box>
    );
}
